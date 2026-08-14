import Image from 'next/image'

import { cn } from '@/lib/utils'

/**
 * ─────────────────────────────────────────────────────────────────────────
 * BRAND ASSETS
 *
 * Both files are derived from brand/novel-tech-original.png (1536×1024, the
 * master — kept outside /public so it is not shipped). They are cropped tight
 * to the artwork, so the rendered height below is the height of the visible
 * logo, with no invisible padding inflating it.
 *
 *   mark   → the N glyph, swoosh and pixel trail. No words.
 *   lockup → the same mark above "NOVEL / TECHNOLOGIES INC".
 *
 * Why two: in the lockup, "NOVEL" is ~16% of the artwork height and
 * "TECHNOLOGIES INC" ~5%. At the 40px a 64px header allows, those render at
 * roughly 6px and 2px — unreadable. The lockup only resolves from ~80px up,
 * which suits the footer but not the header.
 * ─────────────────────────────────────────────────────────────────────────
 */
const ASSETS = {
  mark: { src: '/novel-tech-mark.png', width: 255, height: 200 },
  lockup: { src: '/novel-tech-lockup.png', width: 410, height: 320 },
} as const

export type LogoVariant = keyof typeof ASSETS

export function Logo({
  variant = 'lockup',
  /** Rendered height in px. Width follows the artwork's aspect ratio. */
  height = 42,
  /** Set on the header logo only — it is above the fold on every page. */
  priority = false,
  className,
}: {
  variant?: LogoVariant
  height?: number
  priority?: boolean
  className?: string
}) {
  const asset = ASSETS[variant]
  const width = Math.round(asset.width * (height / asset.height))

  return (
    <Image
      src={asset.src}
      // Neither variant renders legible words at UI size, so the image always
      // carries the company name for assistive tech. Where the wrapping link
      // sets its own aria-label (the header), that label wins — no duplication.
      alt="Novel Technologies"
      width={width}
      height={height}
      priority={priority}
      // Explicit intrinsic size + fixed height means the box is reserved
      // before the image loads, so the header never shifts.
      className={cn('w-auto object-contain', className)}
      style={{ height: `${height}px` }}
      sizes={`${width}px`}
    />
  )
}
