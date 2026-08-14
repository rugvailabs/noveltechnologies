'use server'

/**
 * Contact form submission.
 *
 * Validation is server-side and authoritative — the client-side checks exist
 * only to give faster feedback. Field errors are returned keyed by field so
 * the form can render them inline and associate them via aria-describedby.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * NOT WIRED TO A DELIVERY MECHANISM.
 *
 * The submission is validated and logged, then reported as successful. Before
 * launch, replace the marked block below with a real destination — a
 * transactional email provider, a CRM endpoint, or a database write. Until
 * that is done, submissions are not reaching anyone.
 * ─────────────────────────────────────────────────────────────────────────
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

  // ── Replace this block with real delivery ──────────────────────────────
  // e.g. await resend.emails.send({ ... }) or a CRM API call. Throwing here
  // should be caught and surfaced as a status: 'error' result rather than an
  // unhandled server error.
  console.info('[contact] validated submission', {
    audience: values.audience,
    topic: values.topic,
    email: values.email,
    receivedAt: new Date().toISOString(),
  })
  // ───────────────────────────────────────────────────────────────────────

  return {
    status: 'success',
    message:
      values.audience === 'individual'
        ? 'Thank you — an admissions advisor will be in touch within one business day.'
        : 'Thank you — someone from the relevant practice will reply within one business day.',
  }
}
