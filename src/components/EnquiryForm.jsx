import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { getProduct, products } from '../data/products.js'
import {
  emailConfigured,
  buildMessage,
  mailtoLink,
  sendEmail,
  whatsappLink,
} from '../lib/enquiry.js'
import Dropdown from './Dropdown.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { useSaved } from '../lib/saved.js'

const designOptions = [
  { value: '', label: 'Not sure yet', note: 'We can help you choose' },
  ...products.map((p) => ({ value: p.slug, label: p.name, note: p.category, image: p.image })),
]

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1 font-medium text-[#b3123b]"
        >
          {error.message}
        </p>
      )}
    </div>
  )
}

// Pass `design` to lock the form to one design; otherwise the visitor can choose.
export default function EnquiryForm({ design, defaultSlug = '' }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const {
    register,
    handleSubmit,
    getValues,
    setError,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      message: '',
      slug: defaultSlug,
      withSaved: true,
    },
  })

  const chosen = (data) => design ?? getProduct(data.slug)
  const current = design?.slug ?? watch('slug')
  const others = useSaved().filter((slug) => slug !== current).map(getProduct)
  const message = (data) => ({ ...data, alsoLike: data.withSaved ? others : [] })
  const aria = (id) => ({
    id,
    'aria-invalid': Boolean(errors[id]),
    'aria-describedby': errors[id] ? `${id}-error` : undefined,
  })

  const onWhatsApp = (data) => {
    window.open(
      whatsappLink(buildMessage(message(data), chosen(data))),
      '_blank',
      'noopener',
    )
  }

  const onEmail = async (data) => {
    if (!emailConfigured) {
      window.location.href = mailtoLink(message(data), chosen(data))
      return
    }
    if (!data.email) {
      setError(
        'email',
        { message: 'Add your email so we can reply' },
        { shouldFocus: true },
      )
      return
    }
    setStatus('sending')
    try {
      await sendEmail(message(data), chosen(data))
      setStatus('sent')
      reset()
    } catch {
      setStatus('failed')
    }
  }

  return (
    <form
      onChange={() => {
        if (status !== 'sending') setStatus('idle')
      }}
      onSubmit={handleSubmit(onWhatsApp)}
      noValidate
      className="grid gap-5"
    >
      <fieldset disabled={status === 'sending'} className="grid gap-5">
        {!design && (
          <Field id="slug" label="Design you like">
            <Dropdown
              id="slug"
              className="field"
              options={designOptions}
              value={watch('slug')}
              onChange={(slug) => {
                setValue('slug', slug)
                setStatus('idle')
              }}
            />
          </Field>
        )}
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Your name" error={errors.name}>
            <input
              maxLength={120}
              {...aria('name')}
              autoComplete="name"
              className="field"
              {...register('name', {
                validate: (v) => v.trim() !== '' || 'Enter your name',
              })}
            />
          </Field>
          <Field id="phone" label="Phone number" error={errors.phone}>
            <input
              maxLength={25}
              {...aria('phone')}
              type="tel"
              autoComplete="tel"
              className="field"
              {...register('phone', {
                validate: (v) =>
                  (/^[\d\s+()-]+$/.test(v) &&
                    /^\d{10,15}$/.test(v.replace(/\D/g, ''))) ||
                  'Enter a phone number with 10 to 15 digits',
              })}
            />
          </Field>
        </div>
        <Field
          id="email"
          label={
            emailConfigured
              ? 'Email (required for email replies)'
              : 'Email (optional)'
          }
          error={errors.email}
        >
          <input
            maxLength={120}
            {...aria('email')}
            type="email"
            autoComplete="email"
            className="field"
            {...register('email', {
              validate: (v) =>
                !v ||
                /^\S+@\S+\.\S+$/.test(v) ||
                'Enter a valid email, like name@gmail.com',
            })}
          />
        </Field>
        <Field id="message" label="Project details (optional)">
          <textarea
            maxLength={800}
            {...aria('message')}
            rows={4}
            placeholder="What does your business do? Which features do you need?"
            className="field"
            {...register('message')}
          />
        </Field>
        {others.length > 0 && (
          <label className="flex items-start gap-3 py-1">
            <input
              type="checkbox"
              className="mt-1 size-5 shrink-0 accent-navy"
              {...register('withSaved')}
            />
            <span>Also mention my saved designs: {others.map((d) => d.name).join(', ')}</span>
          </label>
        )}
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button
            disabled={status === 'sending'}
            type="submit"
            className="btn btn-main flex-1 px-4 whitespace-nowrap"
          >
            <WhatsAppIcon /> Send on WhatsApp
          </button>
          <button
            type="button"
            className="btn btn-line flex-1 px-4 whitespace-nowrap"
            disabled={status === 'sending'}
            onClick={handleSubmit(onEmail)}
          >
            {status === 'sending'
              ? 'Sending…'
              : emailConfigured
                ? 'Send by email'
                : 'Open email app'}
          </button>
        </div>
      </fieldset>{' '}
      <div role="status">
        {status === 'sent' && (
          <p className="rounded-lg bg-mist p-4 font-medium">
            Your enquiry was sent. You will get a reply by phone or email.
          </p>
        )}
        {status === 'failed' && (
          <p className="rounded-lg bg-mist p-4">
            We couldn’t confirm delivery. Use WhatsApp, or{' '}
            <a
              className="link"
              href={mailtoLink(getValues(), chosen(getValues()))}
            >
              send it from your own email app
            </a>
            .
          </p>
        )}
      </div>
    </form>
  )
}
