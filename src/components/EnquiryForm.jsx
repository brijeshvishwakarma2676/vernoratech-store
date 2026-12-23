import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { getProduct, products } from '../data/products.js'
import { buildMessage, mailtoLink, sendEmail, whatsappLink } from '../lib/enquiry.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="font-medium">{label}</label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1 font-medium text-[#b3123b]">{error.message}</p>}
    </div>
  )
}

// Pass `design` to lock the form to one design; otherwise the visitor can choose.
export default function EnquiryForm({ design, defaultSlug = '' }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const { register, handleSubmit, getValues, setError, reset, formState: { errors } } = useForm({
    defaultValues: { name: '', phone: '', email: '', message: '', slug: defaultSlug },
  })

  const chosen = (data) => design ?? getProduct(data.slug)
  const aria = (id) => ({ id, 'aria-invalid': Boolean(errors[id]), 'aria-describedby': errors[id] ? `${id}-error` : undefined })

  const onWhatsApp = (data) => {
    window.open(whatsappLink(buildMessage(data, chosen(data))), '_blank', 'noopener')
  }

  const onEmail = async (data) => {
    if (!data.email) {
      setError('email', { message: 'Add your email so we can reply' }, { shouldFocus: true })
      return
    }
    setStatus('sending')
    try {
      await sendEmail(data, chosen(data))
      setStatus('sent')
      reset()
    } catch (error) {
      console.error(error)
      setStatus('failed')
    }
  }

  return (
    <form onSubmit={handleSubmit(onWhatsApp)} noValidate className="grid gap-5">
      {!design && (
        <Field id="slug" label="Design you like">
          <select {...aria('slug')} {...register('slug')} className="field">
            <option value="">Not sure yet</option>
            {products.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
          </select>
        </Field>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name}>
          <input {...aria('name')} autoComplete="name" className="field" {...register('name', { validate: (v) => v.trim() !== '' || 'Enter your name' })} />
        </Field>
        <Field id="phone" label="Phone number" error={errors.phone}>
          <input {...aria('phone')} type="tel" autoComplete="tel" className="field"
            {...register('phone', { validate: (v) => (/^[\d\s+()-]+$/.test(v) && v.replace(/\D/g, '').length >= 10) || 'Enter a phone number with at least 10 digits' })} />
        </Field>
      </div>
      <Field id="email" label="Email (needed only if you send by email)" error={errors.email}>
        <input {...aria('email')} type="email" autoComplete="email" className="field"
          {...register('email', { validate: (v) => !v || /^\S+@\S+\.\S+$/.test(v) || 'Enter a valid email, like name@gmail.com' })} />
      </Field>
      <Field id="message" label="About your business, and anything you want changed">
        <textarea {...aria('message')} rows={4} className="field" {...register('message')} />
      </Field>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button type="submit" className="btn btn-main flex-1 px-4 whitespace-nowrap"><WhatsAppIcon /> Send on WhatsApp</button>
        <button type="button" className="btn btn-line flex-1 px-4 whitespace-nowrap" disabled={status === 'sending'} onClick={handleSubmit(onEmail)}>
          {status === 'sending' ? 'Sending…' : 'Send by email'}
        </button>
      </div>
      <div role="status">
        {status === 'sent' && <p className="rounded-lg bg-mist p-4 font-medium">Your enquiry was sent. You will get a reply by phone or email.</p>}
        {status === 'failed' && (
          <p className="rounded-lg bg-mist p-4">
            The email did not send. Use WhatsApp, or{' '}
            <a className="link" href={mailtoLink(getValues(), chosen(getValues()))}>send it from your own email app</a>.
          </p>
        )}
      </div>
    </form>
  )
}
