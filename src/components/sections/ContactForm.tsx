'use client'

import { useActionState, useId } from 'react'
import { useFormStatus } from 'react-dom'

import { submitContact, type ContactState } from '@/app/contact/actions'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

const initialState: ContactState = { status: 'idle' }

const topics = [
  { group: 'Training', options: ['IT Training & Placement', 'AI & GenAI Training', 'Placement opportunities'] },
  {
    group: 'Enterprise',
    options: [
      'IT Consulting',
      'Workforce Solutions',
      'Digital Transformation',
      'Cloud & Infrastructure',
      'Enterprise Software Development',
      'Data, AI & Analytics',
    ],
  },
  { group: 'Other', options: ['Careers at Novel Technologies', 'Partnership', 'Something else'] },
]

export function ContactForm() {
  const [state, formAction] = useActionState(submitContact, initialState)
  const uid = useId()

  const fieldId = (name: string) => `${uid}-${name}`
  const errorId = (name: string) => `${uid}-${name}-error`

  if (state.status === 'success') {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-card)] border border-accent-100 bg-accent-50 p-8 text-center"
      >
        <span
          className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-accent text-white"
          aria-hidden="true"
        >
          <Icon name="check" className="size-6" strokeWidth={2.5} />
        </span>
        <h3 className="mt-5 text-h3 font-semibold text-ink">Message sent</h3>
        <p className="mx-auto mt-3 max-w-md text-[0.9375rem] leading-relaxed text-muted">
          {state.message}
        </p>
      </div>
    )
  }

  return (
    <form action={formAction} noValidate className="space-y-6">
      {state.status === 'error' && state.message ? (
        <div
          role="alert"
          className="flex gap-3 rounded-lg border border-danger/25 bg-danger/[0.04] p-4"
        >
          <Icon name="close" className="mt-0.5 size-4 shrink-0 text-danger" strokeWidth={2.5} />
          <p className="text-sm text-danger">{state.message}</p>
        </div>
      ) : null}

      {/* Honeypot — hidden from users and assistive technology alike. */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden">
        <label htmlFor={fieldId('company_website')}>
          Company website (leave blank)
        </label>
        <input
          id={fieldId('company_website')}
          type="text"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-ink">
          Which best describes you? <Required />
        </legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {[
            {
              value: 'individual',
              label: 'An individual',
              hint: 'Training, placement or a career change',
            },
            {
              value: 'enterprise',
              label: 'An organisation',
              hint: 'Consulting, delivery or staffing',
            },
          ].map((option) => (
            <label
              key={option.value}
              className="group relative flex cursor-pointer flex-col rounded-[var(--radius-card)] border border-line bg-base p-4 transition-colors hover:border-line-strong has-[:checked]:border-accent has-[:checked]:bg-accent-50 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
            >
              <input
                type="radio"
                name="audience"
                value={option.value}
                defaultChecked={state.values?.audience === option.value}
                className="sr-only"
                aria-describedby={state.errors?.audience ? errorId('audience') : undefined}
              />
              <span className="text-[0.9375rem] font-semibold text-ink group-has-[:checked]:text-accent-700">
                {option.label}
              </span>
              <span className="mt-1 text-sm text-muted">{option.hint}</span>
            </label>
          ))}
        </div>
        <FieldError id={errorId('audience')} message={state.errors?.audience} />
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id={fieldId('name')}
          errorId={errorId('name')}
          name="name"
          label="Your name"
          autoComplete="name"
          required
          defaultValue={state.values?.name}
          error={state.errors?.name}
        />
        <Field
          id={fieldId('email')}
          errorId={errorId('email')}
          name="email"
          type="email"
          label="Email address"
          autoComplete="email"
          required
          defaultValue={state.values?.email}
          error={state.errors?.email}
        />
      </div>

      <Field
        id={fieldId('organisation')}
        errorId={errorId('organisation')}
        name="organisation"
        label="Organisation"
        hint="Optional — leave blank if this is a personal enquiry"
        autoComplete="organization"
        defaultValue={state.values?.organisation}
        error={state.errors?.organisation}
      />

      <div>
        <label
          htmlFor={fieldId('topic')}
          className="block text-sm font-semibold text-ink"
        >
          What is this about? <Required />
        </label>
        <select
          id={fieldId('topic')}
          name="topic"
          required
          defaultValue={state.values?.topic ?? ''}
          aria-invalid={state.errors?.topic ? true : undefined}
          aria-describedby={state.errors?.topic ? errorId('topic') : undefined}
          className={cn(
            'mt-2 h-11 w-full rounded-lg border bg-base px-3.5 text-[0.9375rem] text-ink transition-colors',
            state.errors?.topic
              ? 'border-danger'
              : 'border-line-strong hover:border-accent-200',
          )}
        >
          <option value="" disabled>
            Choose a topic…
          </option>
          {topics.map((group) => (
            <optgroup key={group.group} label={group.group}>
              {group.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <FieldError id={errorId('topic')} message={state.errors?.topic} />
      </div>

      <div>
        <label
          htmlFor={fieldId('message')}
          className="block text-sm font-semibold text-ink"
        >
          How can we help? <Required />
        </label>
        <p className="mt-1 text-sm text-muted">
          The more specific you are, the better we can route this.
        </p>
        <textarea
          id={fieldId('message')}
          name="message"
          rows={6}
          required
          minLength={20}
          maxLength={4000}
          defaultValue={state.values?.message}
          aria-invalid={state.errors?.message ? true : undefined}
          aria-describedby={state.errors?.message ? errorId('message') : undefined}
          className={cn(
            'mt-2.5 w-full resize-y rounded-lg border bg-base px-3.5 py-3 text-[0.9375rem] leading-relaxed text-ink transition-colors placeholder:text-muted/60',
            state.errors?.message
              ? 'border-danger'
              : 'border-line-strong hover:border-accent-200',
          )}
          placeholder="Tell us what you are trying to do, and where you are with it today."
        />
        <FieldError id={errorId('message')} message={state.errors?.message} />
      </div>

      <div>
        <label className="flex cursor-pointer gap-3">
          <input
            type="checkbox"
            name="consent"
            defaultChecked={state.values?.consent === 'on'}
            aria-describedby={state.errors?.consent ? errorId('consent') : undefined}
            className="mt-0.5 size-4 shrink-0 rounded border-line-strong accent-[var(--color-accent)]"
          />
          <span className="text-sm leading-relaxed text-muted">
            I am happy for Novel Technologies to use these details to respond
            to my enquiry. <Required />
          </span>
        </label>
        <FieldError id={errorId('consent')} message={state.errors?.consent} />
      </div>

      <SubmitButton />

      <p className="text-sm text-muted">
        We reply within one business day. We do not add enquiries to a
        marketing list.
      </p>
    </form>
  )
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button
      type="submit"
      size="lg"
      disabled={pending}
      icon={pending ? undefined : 'arrow-right'}
      className="w-full sm:w-auto"
    >
      {pending ? 'Sending…' : 'Send message'}
    </Button>
  )
}

function Required() {
  return (
    <span className="text-danger" aria-hidden="true">
      *
    </span>
  )
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm text-danger">
      <Icon name="close" className="size-3.5" strokeWidth={2.5} />
      {message}
    </p>
  )
}

function Field({
  id,
  errorId,
  name,
  label,
  hint,
  type = 'text',
  required,
  autoComplete,
  defaultValue,
  error,
}: {
  id: string
  errorId: string
  name: string
  label: string
  hint?: string
  type?: string
  required?: boolean
  autoComplete?: string
  defaultValue?: string
  error?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label} {required ? <Required /> : null}
      </label>
      {hint ? <p className="mt-1 text-sm text-muted">{hint}</p> : null}
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'mt-2 h-11 w-full rounded-lg border bg-base px-3.5 text-[0.9375rem] text-ink transition-colors',
          error ? 'border-danger' : 'border-line-strong hover:border-accent-200',
        )}
      />
      <FieldError id={errorId} message={error} />
    </div>
  )
}
