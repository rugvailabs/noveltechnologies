'use client'

import { useEffect, useRef } from 'react'

import { createHeroScene } from './heroScene'

/**
 * Mounts the hero's 3D lattice canvas.
 *
 * The only client component in the hero background. It owns nothing but the
 * canvas node and the scene's lifetime — all drawing happens in heroScene.ts
 * outside React, so nothing here re-renders after mount.
 */
export function HeroLattice() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const scene = createHeroScene(canvas)
    return () => scene.destroy()
  }, [])

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
}
