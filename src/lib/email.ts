import 'server-only'

import nodemailer from 'nodemailer'
import type { Transporter } from 'nodemailer'

/**
 * Outbound email for the contact form.
 *
 * Configuration lives entirely in environment variables — nothing here reads
 * a hardcoded address or credential, and none of these values are exposed to
 * the client (no NEXT_PUBLIC_ prefix, and `server-only` makes a client import
 * a build error rather than a leak).
 *
 * Required:
 *   SMTP_HOST            e.g. smtp.gmail.com
 *   SMTP_PORT            465 for implicit TLS, 587 for STARTTLS
 *   SMTP_USER            mailbox / API user
 *   SMTP_PASS            password or app-specific password
 *   CONTACT_TO_EMAIL     where enquiries land
 *   CONTACT_FROM_EMAIL   envelope sender; must be a domain you are
 *                        authorised to send as, or SPF/DMARC will reject it
 *
 * The visitor's address is never used as `from`. Sending as an address you do
 * not control is the single most common reason contact forms end up in spam.
 * It goes in `replyTo` instead, so hitting reply still reaches them.
 */

export type ContactEmail = {
  replyTo: string
  subject: string
  text: string
}

export type SendResult =
  | { ok: true }
  | { ok: false; reason: 'not-configured' | 'send-failed' }

const REQUIRED = [
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_USER',
  'SMTP_PASS',
  'CONTACT_TO_EMAIL',
  'CONTACT_FROM_EMAIL',
] as const

function missingConfig(): string[] {
  return REQUIRED.filter((key) => !process.env[key]?.trim())
}

let cached: Transporter | null = null

function transport(): Transporter {
  if (cached) return cached
  const port = Number(process.env.SMTP_PORT)
  cached = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    // 465 is implicit TLS; 587 negotiates STARTTLS after connecting. Setting
    // `secure: true` on 587 makes the connection hang rather than fail.
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    // Serverless functions are killed at their own timeout with no useful
    // error. These bound the wait so a stalled SMTP handshake surfaces as a
    // send failure the form can report, rather than a dead request.
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  })
  return cached
}

export async function sendContactEmail(
  message: ContactEmail,
): Promise<SendResult> {
  const missing = missingConfig()
  if (missing.length > 0) {
    // Deliberately loud. The failure this replaces was a form that reported
    // success while discarding every enquiry.
    console.error(
      `[contact] email not sent — missing env: ${missing.join(', ')}`,
    )
    return { ok: false, reason: 'not-configured' }
  }

  try {
    await transport().sendMail({
      from: process.env.CONTACT_FROM_EMAIL,
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: message.replyTo,
      subject: message.subject,
      text: message.text,
    })
    return { ok: true }
  } catch (error) {
    // Logged in full server-side; the visitor gets a generic message, since
    // SMTP errors can disclose host and account detail.
    console.error('[contact] SMTP send failed', error)
    return { ok: false, reason: 'send-failed' }
  }
}
