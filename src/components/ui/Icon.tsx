import { cn } from '@/lib/utils'

/**
 * Inline icon set.
 *
 * Stroke-based, 24×24, 1.5px weight, `currentColor` throughout — the thin
 * consistent weight is what makes the set read as "engineered" rather than
 * decorative. Kept local instead of pulling an icon package: the site uses
 * ~40 glyphs, and inlining them removes a runtime dependency and any
 * client-side icon-font flash.
 */

export type IconName = keyof typeof paths

const paths = {
  // --- Navigation & control ------------------------------------------------
  'arrow-right': 'M5 12h14M13 6l6 6-6 6',
  'arrow-up-right': 'M7 17 17 7M8 7h9v9',
  'arrow-left': 'M19 12H5M11 18l-6-6 6-6',
  'chevron-down': 'm6 9 6 6 6-6',
  'chevron-right': 'm9 6 6 6-6 6',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'M6 6l12 12M18 6L6 18',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  check: 'm4 12 5 5L20 6',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.35-4.35',
  filter: 'M3 5h18M6 12h12M10 19h4',
  external: 'M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',

  // --- Contact -------------------------------------------------------------
  mail: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7ZM3 7l9 6 9-6',
  phone:
    'M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z',
  'map-pin': 'M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3.5 2',

  // --- Service marks -------------------------------------------------------
  /** IT Training */
  cap: 'M12 4 2 9l10 5 10-5-10-5ZM6 11.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5M20 9.5V15',
  /** AI & GenAI */
  spark: 'M12 3v4M12 17v4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M3 12h4M17 12h4M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8',
  /** IT Consulting */
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM15.5 8.5l-2 5-5 2 2-5 5-2Z',
  /** Workforce Solutions */
  users:
    'M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM22 20v-1.5a4 4 0 0 0-3-3.87M16 3.6a4 4 0 0 1 0 7.75',
  /** Digital Transformation */
  transform: 'M4 8h11a4 4 0 0 1 0 8H9M4 8l3-3M4 8l3 3M20 16H9M20 16l-3-3M20 16l-3 3',
  /** Cloud & Infrastructure */
  cloud:
    'M7 19h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.3 9.5 3.75 3.75 0 0 0 7 19Z',
  /** Enterprise Software Development */
  code: 'm8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16',
  /** Data, AI & Analytics */
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',

  // --- Industry marks ------------------------------------------------------
  bank: 'M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18M12 3l9 5H3l9-5Z',
  health: 'M12 21s-7-4.6-7-9.6A4.4 4.4 0 0 1 12 8a4.4 4.4 0 0 1 7 3.4c0 5-7 9.6-7 9.6Z',
  cart: 'M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.2a1.5 1.5 0 0 0 1.5-1.2L21 8H6M9 20.5h.01M17 20.5h.01',
  factory: 'M3 21V10l6 4V10l6 4V6l6 4v11H3ZM7 21v-4M13 21v-4M18 21v-4',
  truck: 'M3 6h11v11H3zM14 10h4l3 3v4h-7M7 20a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5ZM17.5 20a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Z',
  bolt: 'M13 3 5 14h6l-1 7 8-11h-6l1-7Z',
  shield: 'M12 21s7-3.2 7-9V6l-7-3-7 3v6c0 5.8 7 9 7 9Z',
  'shield-check': 'M12 21s7-3.2 7-9V6l-7-3-7 3v6c0 5.8 7 9 7 9ZM9 12l2 2 4-4',
  building: 'M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 10h4a1 1 0 0 1 1 1v10M3 21h18M8 8h3M8 12h3M8 16h3',
  signal: 'M5 12.5a9.5 9.5 0 0 1 14 0M8 16a5 5 0 0 1 8 0M12 20h.01M2 9a14 14 0 0 1 20 0',

  // --- Content & proof -----------------------------------------------------
  quote: 'M9 6c-3 1.5-5 4.5-5 8 0 2.5 1.5 4 3.5 4S11 16.5 11 14.5 9.5 11 7.5 11H7M20 6c-3 1.5-5 4.5-5 8 0 2.5 1.5 4 3.5 4S22 16.5 22 14.5 20.5 11 18.5 11H18',
  star: 'm12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z',
  briefcase:
    'M3 8a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8ZM9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12h18',
  calendar: 'M4 6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6ZM8 3v4M16 3v4M4 10h16',
  file: 'M6 3h8l4 4v14H6V3ZM14 3v4h4M9 13h6M9 17h6',
  lock: 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
  layers: 'm12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17.5l9 5 9-5',
  gauge: 'M12 20a8 8 0 1 0-8-8M12 20a8 8 0 0 0 8-8M12 12l4-3',
  route: 'M6 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM18 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM6 8v5a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3',
  refresh: 'M20 11a8 8 0 0 0-14-4.5L4 9M4 13a8 8 0 0 0 14 4.5L20 15M4 5v4h4M20 19v-4h-4',
  database: 'M12 8c4.4 0 8-1.1 8-2.5S16.4 3 12 3 4 4.1 4 5.5 7.6 8 12 8ZM4 5.5v13C4 19.9 7.6 21 12 21s8-1.1 8-2.5v-13M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5',

  // --- Social --------------------------------------------------------------
  /**
   * Bare "in" letterform, no enclosing square. Correct for the footer, where
   * it sits inside a bordered button alongside three other bare marks — a
   * square inside that button would be a box in a box, and would be the only
   * one of the four drawn that way.
   */
  linkedin: 'M5.5 9v10M5.5 5.5v.01M10 19v-6a3 3 0 0 1 6 0v6M10 19v-9',
  /**
   * WhatsApp. Two subpaths — the tailed bubble, then the handset — because the
   * mark is not recognisable without both, and the official asset is a filled
   * glyph that would not match this stroke-based set. Drawn at the same 1.5px
   * weight as everything else so it sits correctly beside the other marks.
   */
  whatsapp:
    'M12 3.6a8.4 8.4 0 0 0-7.2 12.8L3.6 20.4l4.1-1.1A8.4 8.4 0 1 0 12 3.6Z' +
    'M9.3 8.7c.2-.4.5-.4.7-.4h.4c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .4-.1.5l-.4.4c-.1.2-.1.3 0 .5a6 6 0 0 0 2.5 2.1c.2.1.4.1.5-.1l.4-.5c.2-.1.3-.2.5-.1l1.4.7c.2.1.3.2.3.4 0 .6-.4 1.2-.9 1.4-.5.3-1 .3-1.6.1a9.4 9.4 0 0 1-5.3-4.7c-.3-.7-.3-1.5.5-2.1Z',
  x: 'm4 4 16 16M20 4 4 20',
  github:
    'M15 21v-3.2c0-1 -.3-1.7-.9-2.2 3-.3 5.9-1.5 5.9-6.4a5 5 0 0 0-1.3-3.4 4.6 4.6 0 0 0-.1-3.4s-1.1-.3-3.6 1.3a12.3 12.3 0 0 0-6 0C6.5 2.1 5.4 2.4 5.4 2.4a4.6 4.6 0 0 0-.1 3.4A5 5 0 0 0 4 9.2c0 4.9 2.9 6.1 5.9 6.4-.5.5-.8 1.1-.9 1.9v3.5M9 18c-3 1-4.5-1-5.5-2',
  youtube:
    'M2.5 8.5a3 3 0 0 1 3-3h13a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3v-7ZM10.5 9.5l5 2.5-5 2.5v-5Z',
} as const

type IconProps = {
  name: IconName
  className?: string
  /**
   * Icons default to decorative (aria-hidden). Supply a label only when the
   * icon is the sole content of an interactive element.
   */
  label?: string
  strokeWidth?: number
}

export function Icon({ name, className, label, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('size-6 shrink-0', className)}
      aria-hidden={label ? undefined : true}
      role={label ? 'img' : undefined}
      aria-label={label}
    >
      {label ? <title>{label}</title> : null}
      <path d={paths[name]} />
    </svg>
  )
}
