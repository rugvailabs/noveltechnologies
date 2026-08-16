import { Icon } from '@/components/ui/Icon'
import { site, whatsappHref } from '@/lib/site'

/**
 * Floating WhatsApp contact button.
 *
 * Rendered once from the root layout, so it is present on every page.
 *
 * COLOUR IS THE ONE DELIBERATE EXCEPTION IN THE PALETTE. Every other surface
 * on this site stays inside the blue family by rule. WhatsApp green is used
 * here because the button is a third-party affordance that people recognise
 * by colour before they read the glyph — a blue one reads as a generic chat
 * widget. It is scoped to this component and defined nowhere else, so it
 * cannot leak into the design system. Switching it to `bg-accent` is a
 * one-line change if the brand consistency matters more.
 *
 * Which green matters, and it is measured. WhatsApp's bright #25D366 puts the
 * white glyph at 1.98:1, well under the 3:1 that SC 1.4.11 asks of a non-text
 * element — the mark would be legible only as a shape. The darker brand green
 * #128C7E gives 4.14:1, and the hover state 5.79:1, so the resting fill is the
 * dark green rather than the one most people picture.
 */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      // The accessible name says what happens, not just where it goes: a
      // screen-reader user should know this leaves the site for another app.
      aria-label={`Message ${site.name} on WhatsApp (opens WhatsApp)`}
      className={[
        // Fixed above everything except the mobile drawer (z-40) and the
        // sticky header (z-50), so it never covers navigation.
        'fixed bottom-5 right-5 z-30 inline-flex size-14 items-center justify-center',
        'rounded-full text-white shadow-[var(--shadow-lift)]',
        // Darker of the two WhatsApp greens — see the contrast note above.
        'bg-[#128C7E] hover:bg-[#0f7268]',
        'transition-[background-color,transform,box-shadow]',
        'duration-[var(--duration-hover)] ease-[var(--ease-out-quint)]',
        'hover:-translate-y-0.5 active:translate-y-0',
        // The global focus ring is accent blue, which is invisible against a
        // green button. A white ring with an offset reads on both.
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
        // Clear of the mobile bottom bar and safe-area inset on iOS.
        'mb-[env(safe-area-inset-bottom)]',
      ].join(' ')}
    >
      {/* strokeWidth 1.75: the glyph is small and sits on a saturated ground,
          where the set's default 1.5 thins out. */}
      <Icon name="whatsapp" className="size-7" strokeWidth={1.75} />
    </a>
  )
}
