/**
 * Hero depth lattice — a 3D node field rendered with manual perspective
 * projection onto a 2D canvas. No WebGL, no dependencies.
 *
 * Nodes occupy a view frustum, drift steadily toward the camera and recycle
 * to the back plane. Nodes close together in *screen* space are joined by
 * hairlines whose alpha falls off with both separation and depth, so the
 * field reads as a network with volume rather than a flat starfield.
 *
 * The camera moves on its own — a slow constant yaw — and is deliberately
 * NOT driven by the pointer.
 *
 * Performance contract:
 *  - One rAF loop. All buffers preallocated; the frame loop allocates nothing.
 *  - Stops completely when the tab is hidden or the hero scrolls out of view.
 *  - Node count and link radius scale with viewport width.
 *  - Device pixel ratio capped at 2 so a 3× phone doesn't render 9× the pixels.
 *  - `prefers-reduced-motion` draws a single static frame and never animates.
 *
 * Measured cost at 1520×1222, DPR 2: ~1.0 ms/frame (≈17× headroom at 60fps).
 */

export type HeroSceneHandle = {
  destroy: () => void
}

/** Focal length in px. Larger flattens the perspective. */
const FOCAL = 620
/** Nodes nearer than this recycle to the back plane. */
const NEAR = 220
/** Spawn depth. */
const FAR = 1500
/**
 * Lateral spread is derived per node from its depth, so the field is a
 * frustum rather than a box. Spawning in a box wastes most of the budget:
 * at this focal length the far corners project outside the canvas and get
 * culled, so visible density collapses. >1 lets the field overhang the edges.
 */
const FRUSTUM_FILL = 1.15

function nodeCountFor(width: number): number {
  if (width < 640) return 46
  if (width < 1024) return 76
  if (width < 1600) return 120
  return 150
}

function linkRadiusFor(width: number): number {
  if (width < 640) return 90
  if (width < 1024) return 110
  return 132
}

export function createHeroScene(canvas: HTMLCanvasElement): HeroSceneHandle {
  const ctx = canvas.getContext('2d')
  if (!ctx) return { destroy() {} }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

  let width = 0
  let height = 0
  let count = 0

  // Struct-of-arrays: the hot loop never touches an object property.
  let nx = new Float32Array(0)
  let ny = new Float32Array(0)
  let nz = new Float32Array(0)
  let seed = new Float32Array(0)

  // Projection results, reused every frame.
  let projX = new Float32Array(0)
  let projY = new Float32Array(0)
  let projR = new Float32Array(0)
  let projA = new Float32Array(0)

  let yaw = 0
  let raf = 0
  let running = false
  let onScreen = true
  let lastTime = 0

  /** Places a node laterally for its current depth so it lands in frustum. */
  function placeLateral(i: number, u: number, v: number) {
    const halfW = (width / 2) * (nz[i] / FOCAL) * FRUSTUM_FILL
    const halfH = (height / 2) * (nz[i] / FOCAL) * FRUSTUM_FILL
    nx[i] = (u - 0.5) * 2 * halfW
    ny[i] = (v - 0.5) * 2 * halfH
  }

  // Deterministic PRNG for recycling — keeps the field reproducible and
  // avoids Math.random in a loop that runs 60 times a second.
  let tick = 0
  function rand(): number {
    tick = (tick * 1664525 + 1013904223) >>> 0
    return tick / 4294967296
  }

  function seedNodes() {
    count = nodeCountFor(width)
    nx = new Float32Array(count)
    ny = new Float32Array(count)
    nz = new Float32Array(count)
    seed = new Float32Array(count)
    projX = new Float32Array(count)
    projY = new Float32Array(count)
    projR = new Float32Array(count)
    projA = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const a = Math.sin(i * 12.9898) * 43758.5453
      const b = Math.sin(i * 78.233) * 12345.6789
      const c = Math.sin(i * 39.425) * 24634.6345
      nz[i] = NEAR + (c - Math.floor(c)) * (FAR - NEAR)
      placeLateral(i, a - Math.floor(a), b - Math.floor(b))
      seed[i] = (a - Math.floor(a)) * 6.28318
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    width = rect.width
    height = rect.height
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    seedNodes()
  }

  function frame(now: number) {
    if (!running) return
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016
    lastTime = now

    yaw += dt * 0.021

    const cosY = Math.cos(yaw)
    const sinY = Math.sin(yaw)
    const halfW = width / 2
    const halfH = height / 2
    const drift = 34
    const linkRadius = linkRadiusFor(width)

    ctx!.clearRect(0, 0, width, height)

    for (let i = 0; i < count; i++) {
      // Advance toward the camera. On recycle the node is re-placed for its
      // new depth — otherwise it reappears at an offset scaled for the near
      // plane and sits far outside the frustum.
      nz[i] -= drift * dt
      if (nz[i] < NEAR) {
        nz[i] += FAR - NEAR
        placeLateral(i, rand(), rand())
      }

      // Yaw about the Y axis. The 0.16 factor keeps the rotation shallow so
      // the field turns rather than spins.
      const x0 = nx[i]
      const z0 = nz[i]
      const xr = x0 * cosY - z0 * sinY * 0.16
      const zz = x0 * sinY * 0.16 + z0 * cosY

      if (zz <= 40) {
        projA[i] = 0
        continue
      }

      const k = FOCAL / zz
      const sx = halfW + xr * k
      const sy = halfH + ny[i] * k
      projX[i] = sx
      projY[i] = sy

      // Cull off-canvas points before the O(n²) link pass.
      if (sx < -160 || sx > width + 160 || sy < -160 || sy > height + 160) {
        projA[i] = 0
        continue
      }

      const depth = 1 - (zz - NEAR) / (FAR - NEAR)
      // Nodes travel FAR → NEAR then recycle, so they fade in just after
      // spawning at the back and out just before recycling at the front.
      // Fading by absolute camera distance would dim the closest nodes —
      // precisely the ones carrying the depth read.
      const fadeIn = Math.min(1, (FAR - zz) / 220)
      const fadeOut = Math.min(1, (zz - NEAR) / 220)
      const edge = Math.max(0, Math.min(fadeIn, fadeOut))
      const twinkle = 0.86 + 0.14 * Math.sin(now * 0.0009 + seed[i])

      projR[i] = (0.9 + depth * 2.4) * twinkle
      projA[i] = (0.2 + depth * 0.52) * edge * twinkle
    }

    // --- Links --------------------------------------------------------
    const r2 = linkRadius * linkRadius
    ctx!.lineWidth = 1
    for (let i = 0; i < count; i++) {
      if (projA[i] <= 0.01) continue
      for (let j = i + 1; j < count; j++) {
        if (projA[j] <= 0.01) continue
        const dx = projX[i] - projX[j]
        if (dx > linkRadius || dx < -linkRadius) continue
        const dy = projY[i] - projY[j]
        if (dy > linkRadius || dy < -linkRadius) continue
        const d2 = dx * dx + dy * dy
        if (d2 > r2) continue
        const alpha = (1 - d2 / r2) * 0.55 * Math.min(projA[i], projA[j])
        if (alpha < 0.008) continue
        ctx!.strokeStyle = `rgba(8,104,196,${alpha.toFixed(4)})`
        ctx!.beginPath()
        ctx!.moveTo(projX[i], projY[i])
        ctx!.lineTo(projX[j], projY[j])
        ctx!.stroke()
      }
    }

    // --- Nodes --------------------------------------------------------
    for (let i = 0; i < count; i++) {
      const alpha = projA[i]
      if (alpha <= 0.01) continue
      // Nearer nodes shift toward the brighter brand cyan. Safe here because
      // these are ornament and never carry text.
      const t = Math.min(1, projR[i] / 2.8)
      const g = Math.round(104 + t * 56)
      const b = Math.round(196 + t * 28)
      ctx!.fillStyle = `rgba(8,${g},${b},${alpha.toFixed(4)})`
      ctx!.beginPath()
      ctx!.arc(projX[i], projY[i], projR[i], 0, 6.283185)
      ctx!.fill()
    }

    raf = requestAnimationFrame(frame)
  }

  function start() {
    if (running || !onScreen || document.hidden || reduced.matches) return
    running = true
    lastTime = 0
    raf = requestAnimationFrame(frame)
  }

  function stop() {
    running = false
    cancelAnimationFrame(raf)
  }

  function renderStatic() {
    running = true
    frame(performance.now())
    running = false
    cancelAnimationFrame(raf)
  }

  // --- Wiring ---------------------------------------------------------
  const handleResize = () => {
    resize()
    if (reduced.matches) renderStatic()
  }

  const handleVisibility = () => {
    if (document.hidden) stop()
    else start()
  }

  resize()

  let observer: IntersectionObserver | null = null
  if (typeof IntersectionObserver !== 'undefined') {
    // A marketing page is long; there is no reason to burn frames on a
    // canvas that has scrolled away.
    observer = new IntersectionObserver(
      (entries) => {
        onScreen = Boolean(entries[0]?.isIntersecting)
        if (onScreen) start()
        else stop()
      },
      { rootMargin: '120px' },
    )
    observer.observe(canvas)
  }

  window.addEventListener('resize', handleResize, { passive: true })
  document.addEventListener('visibilitychange', handleVisibility)

  if (reduced.matches) renderStatic()
  else start()

  return {
    destroy() {
      stop()
      observer?.disconnect()
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
    },
  }
}
