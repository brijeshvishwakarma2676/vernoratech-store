import { site } from '../data/site.js'

export const formatPrice = (price) =>
  price == null
    ? 'Ask for price'
    : `From ${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price)}`

export const telLink = (phone) => `tel:${phone.replaceAll(' ', '')}`

export const whatsappLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

const subjectFor = (design) =>
  design ? `Website enquiry: ${design.name}` : 'Website enquiry'

export const buildMessage = ({ name, phone, email, message, alsoLike }, design) =>
  [
    design
      ? `Hi ${site.person}, I like the "${design.name}" website. I want one like this.`
      : `Hi ${site.person}, I want a website.`,
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    email ? `Email: ${email}` : null,
    message ? `Details: ${message}` : null,
    design ? `Design: ${window.location.origin}/designs/${design.slug}` : null,
    alsoLike?.length ? `Also like: ${alsoLike.map((d) => d.name).join(', ')}` : null,
  ]
    .filter((line) => line === '' || Boolean(line))
    .join('\n')

export const mailtoLink = (data, design) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subjectFor(design))}&body=${encodeURIComponent(buildMessage(data, design))}`

// Uses the same EmailJS template as the portfolio contact form.
export const sendEmail = async (data, design) => {
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    signal:
      typeof AbortSignal.timeout === 'function'
        ? AbortSignal.timeout(15000)
        : undefined,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID,
      template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      user_id: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      template_params: {
        from_name: data.name,
        from_email: data.email,
        subject: subjectFor(design),
        message: buildMessage(data, design),
        initials: data.name
          .trim()
          .split(/\s+/)
          .map((w) => w[0])
          .slice(0, 2)
          .join('')
          .toUpperCase(),
      },
    }),
  })
  if (!res.ok) throw new Error(`EmailJS ${res.status}`)
}

export const emailConfigured = Boolean(
  import.meta.env?.VITE_EMAILJS_SERVICE_ID &&
  import.meta.env?.VITE_EMAILJS_TEMPLATE_ID &&
  import.meta.env?.VITE_EMAILJS_PUBLIC_KEY,
)
