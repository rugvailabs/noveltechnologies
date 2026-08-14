'use client'

import { useEffect, useRef } from 'react'

/**
 * Background video for the home hero.
 *
 * Almost everything here is declarative — `autoPlay muted loop playsInline`
 * is what browsers require, and if autoplay is refused (iOS low-power mode,
 * data saver, a strict autoplay policy) the element falls back to its own
 * `poster` frame automatically. No JavaScript is needed for that path.
 *
 * The one thing markup cannot express is the motion preference, which is why
 * this is a client component: under `prefers-reduced-motion` the video is
 * paused on the first frame so the hero becomes a still image. Doing it in an
 * effect rather than during render keeps the server and client markup
 * identical, so there is no hydration mismatch.
 */
const SOURCE = '/video/hero-background.mp4'

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    // The footage is a 16:9 banner with its motifs at the far left and right.
    // In a narrow, tall viewport `object-fit: cover` crops ~514px from each
    // side — over 80% of the frame — leaving only the deliberately empty
    // centre. Below this width the video is not merely unhelpful, it is
    // invisible, so it is never fetched and the poster carries the hero.
    // That saves ~1.9MB on precisely the connections least able to afford it.
    const wideEnough = window.matchMedia('(min-width: 1024px)')

    const apply = () => {
      const wanted = wideEnough.matches && !reduced.matches

      if (!wanted) {
        if (video.getAttribute('src')) {
          video.removeAttribute('src')
          video.load() // drops the buffered data and falls back to the poster
        }
        return
      }

      if (!video.getAttribute('src')) {
        video.setAttribute('src', SOURCE)
        video.load()
      }
      // play() rejects when the browser refuses autoplay (iOS low-power mode,
      // data saver, a strict autoplay policy). That is a normal outcome, not
      // an error — the poster frame is already showing underneath.
      void video.play().catch(() => {})
    }

    apply()
    reduced.addEventListener('change', apply)
    wideEnough.addEventListener('change', apply)
    return () => {
      reduced.removeEventListener('change', apply)
      wideEnough.removeEventListener('change', apply)
    }
  }, [])

  return (
    // No `src` in the markup on purpose — it is attached by the effect above
    // only when the viewport can actually show the frame. A video element
    // with a poster and no source simply renders the poster, so the server
    // and client markup stay identical and there is nothing to hydrate wrong.
    <video
      ref={videoRef}
      className="hero-video"
      poster="/video/hero-poster.jpg"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
    />
  )
}
