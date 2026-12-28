import { useSearchParams } from 'react-router-dom'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { getProduct } from '../data/products.js'
import { site } from '../data/site.js'
import { telLink } from '../lib/enquiry.js'

export default function ContactPage() {
  const [params] = useSearchParams()
  const design = getProduct(params.get('design'))

  return (
    <div className="wrap grid gap-12 py-12 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:py-20">
      <title>Send an enquiry | VernoraTech</title>
      <div>
        <p className="kicker mb-4">
          <span className="burst" />
          Project enquiry
        </p>
        <h1 className="text-5xl sm:text-6xl">Let’s plan your website</h1>
        <p className="mt-5 max-w-md text-lg">
          Choose a design or describe your idea. You can also call or email{' '}
          {site.person} directly.
        </p>
        <ul className="mt-6 grid gap-1">
          {site.phones.map(({ number, use }) => (
            <li key={number}>
              <a className="link tap" href={telLink(number)}>
                {number}
              </a>
              <span className="ml-3 text-sm text-navy-soft">{use}</span>
            </li>
          ))}
          <li>
            <a className="link tap break-all" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </li>
        </ul>
      </div>
      <div className="min-w-0 self-start panel border border-line p-5 sm:p-8">
        <EnquiryForm key={design?.slug} defaultSlug={design?.slug} />
      </div>
    </div>
  )
}
