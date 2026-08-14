import { HeroLattice } from './HeroLattice'

/**
 * Layered backdrop for the home hero.
 *
 * Three layers: two soft brand blooms (CSS) and the 3D node lattice (canvas).
 *
 * This is a server component. The only JavaScript that reaches the browser is
 * the lattice itself — the previous pointer-parallax loop, the cursor-tracking
 * glow, the flat grid, the shimmer sweep and the mote field have all been
 * removed. The lattice supplies the depth and movement they were approximating,
 * and the background no longer reacts to the pointer at all.
 */
export function AnimatedHeroBackground() {
  return (
    <div className="hero-stack" aria-hidden="true">
      <div className="hero-bloom-b" />
      <div className="hero-bloom-a" />
      <HeroLattice />
    </div>
  )
}
