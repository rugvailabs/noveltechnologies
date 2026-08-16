import Image from 'next/image'

import { cn } from '@/lib/utils'

/**
 * ─────────────────────────────────────────────────────────────────────────
 * BRAND ASSETS — the files themselves are locked and are not modified here.
 * What this component controls is how they are presented: which variant, at
 * what size, with what pixel density, and with how much space around them.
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
 * "TECHNOLOGIES INC" ~5%. At the 44px a 64px header allows, those render at
 * roughly 7px and 2px — which is what the header was shipping, and why the
 * logo read as soft. `minHeight` below makes that a build-time error rather
 * than something to notice in a screenshot.
 * ─────────────────────────────────────────────────────────────────────────
 */
const ASSETS = {
  mark: {
    src: '/novel-tech-mark.png',
    width: 255,
    height: 200,
    /** A single glyph holds together down to this height. */
    minHeight: 28,
  },
  lockup: {
    src: '/novel-tech-lockup.png',
    width: 410,
    height: 320,
    /**
     * 52, not 72.
     *
     * The original floor was set where BOTH lines resolve — "NOVEL" and the
     * "TECHNOLOGIES INC" sub-line beneath it. Compared side by side at 36, 44,
     * 56, 64, 72 and 88px, "NOVEL" is comfortably legible from the low 50s;
     * the sub-line stays a grey smear until roughly 72 because it is only ~5%
     * of the artwork height.
     *
     * The header now runs the lockup at 52px, which is a deliberate trade: the
     * wordmark reads, the sub-line is present but not readable at a glance.
     * The footer still renders it at 88px, where both lines resolve properly.
     * Below 52 even "NOVEL" breaks down, so that is where the guard sits.
     */
    minHeight: 52,
  },
} as const

export type LogoVariant = keyof typeof ASSETS

/**
 * Minimum clear space around the artwork, as a multiple of its rendered
 * height. Mirrors `--logo-clearspace` in the theme. Call sites are responsible
 * for the gap to their neighbours; this is the number they hold to, and the
 * two call sites in the app both state it explicitly.
 */
export const LOGO_CLEARSPACE = 0.25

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

  if (process.env.NODE_ENV !== 'production' && height < asset.minHeight) {
    throw new Error(
      `Logo: the "${variant}" variant is not legible below ${asset.minHeight}px ` +
        `and was asked for ${height}px. Use the "mark" variant where there is ` +
        `not room for the wordmark.`,
    )
  }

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
      quality={90}
      // No `sizes`. It was set to the exact rendered width, which caps the
      // generated srcset at 1× — the header was being served a 56px-wide
      // bitmap for a 56px box, so every HiDPI display upscaled it. Omitting
      // `sizes` on a fixed-size image is what makes Next emit the 1×/2× pair.
      //
      // Both variants have the source resolution for it: the mark is 255px
      // wide for a 46px box, the lockup 410px for a 113px box.
      //
      // Explicit intrinsic size + fixed height means the box is reserved
      // before the image loads, so the header never shifts.
      className={cn('w-auto object-contain', className)}
      style={{ height: `${height}px` }}
    />
  )
}
