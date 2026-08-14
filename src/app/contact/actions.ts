'use server'

import { sendContactEmail } from '@/lib/email'
import { site } from '@/lib/site'

/**
 * Contact form submission.
 *
 * Validation is server-side and authoritative — the client-side checks exist
 * only to give faster feedback. Field errors are returned keyed by field so
 * the form can render them inline and associate them via aria-describedby.
 *
 * Delivery is SMTP, configured entirely by environment variable — see
 * lib/email.ts and .env.example. If it is unconfigured or the send fails, the
 * form says so and offers the direct address. It never reports success for a
 * message that was not delivered, which is what it used to do.
 */

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<ContactField, string>>
  /** Echoed back so the form can repopulate after a failed submission. */
  values?: Partial<Record<ContactField, string>>
}

export type ContactField =
  | 'name'
  | 'email'
  | 'organisation'
  | 'audience'
  | 'topic'
  | 'message'
  | 'consent'

const AUDIENCES = ['individual', 'enterprise'] as const

/** Deliberately permissive — overly strict patterns reject valid addresses. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const MAX = {
  name: 120,
  email: 200,
  organisation: 160,
  topic: 120,
  message: 4000,
} as const

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const read = (key: ContactField) => String(formData.get(key) ?? '').trim()

  const values = {
    name: read('name'),
    email: read('email'),
    organisation: read('organisation'),
    audience: read('audience'),
    topic: read('topic'),
    message: read('message'),
    consent: read('consent'),
  }

  // Honeypot: a field hidden from users and left empty by real submissions.
  // Bots fill every input, so a value here means we discard silently — and
  // report success, so the bot gets no signal about what rejected it.
  if (String(formData.get('company_website') ?? '').trim() !== '') {
    return { status: 'success', message: 'Thank you — your message has been received.' }
  }

  const errors: ContactState['errors'] = {}

  if (!values.name) {
    errors.name = 'Please tell us your name.'
  } else if (values.name.length > MAX.name) {
    errors.name = `Please keep this under ${MAX.name} characters.`
  }

  if (!values.email) {
    errors.email = 'We need an email address to reply to.'
  } else if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = 'That does not look like a valid email address.'
  } else if (values.email.length > MAX.email) {
    errors.email = `Please keep this under ${MAX.email} characters.`
  }

  if (values.organisation.length > MAX.organisation) {
    errors.organisation = `Please keep this under ${MAX.organisation} characters.`
  }

  if (!AUDIENCES.includes(values.audience as (typeof AUDIENCES)[number])) {
    errors.audience = 'Please choose which best describes you.'
  }

  if (!values.topic) {
    errors.topic = 'Please choose what this is about.'
  }

  if (!values.message) {
    errors.message = 'Please tell us a little about what you need.'
  } else if (values.message.length < 20) {
    errors.message = 'A sentence or two more would help us route this properly.'
  } else if (values.message.length > MAX.message) {
    errors.message = `Please keep this under ${MAX.message} characters.`
  }

  if (values.consent !== 'on') {
    errors.consent = 'Please confirm you are happy for us to reply.'
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: 'error',
      message: 'Please correct the highlighted fields and try again.',
      errors,
      values,
    }
  }

  const audienceLabel =
    values.audience === 'individual' ? 'Individual' : 'Enterprise'

  const sent = await sendContactEmail({
    // Reply goes to the visitor. `from` stays a domain we control — see
    // lib/email.ts for why that distinction matters.
    replyTo: values.email,
    subject: `[${audienceLabel}] ${values.topic} — ${values.name}`,
    text: [
      `Audience:     ${audienceLabel}`,
      `Topic:        ${values.topic}`,
      `Name:         ${values.name}`,
      `Email:        ${values.email}`,
      `Organisation: ${values.organisation || '—'}`,
      `Received:     ${new Date().toISOString()}`,
      '',
      'Message',
      '-------',
      values.message,
    ].join('\n'),
  })

  if (!sent.ok) {
    // The visitor is not left stranded: they get the address to write to
    // directly, and their text is echoed back so nothing they typed is lost.
    return {
      status: 'error',
      message:
        `We could not send your message just now. Please email us directly at ` +
        `${site.contact.email} and we will pick it up from there.`,
      values,
    }
  }

  return {
    status: 'success',
    message:
      values.audience === 'individual'
        ? 'Thank you — an admissions advisor will be in touch within one business day.'
        : 'Thank you — someone from the relevant practice will reply within one business day.',
  }
}
