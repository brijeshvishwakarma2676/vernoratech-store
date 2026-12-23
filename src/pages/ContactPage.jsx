import { useSearchParams } from 'react-router-dom'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { getProduct } from '../data/products.js'
import { site } from '../data/site.js'

export default function ContactPage() {
  const [params] = useSearchParams()
  const design = getProduct(params.get('design'))

  return (
    <div className="wrap grid gap-12 py-12 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:py-20">
      <title>Send an enquiry | VernoraTech</title>
      <div>
        <h1 className="text-4xl sm:text-5xl">Tell us what you want built</h1>
        <p className="mt-5 max-w-md text-lg">Fill in the form, or contact {site.person} directly.</p>
        <ul className="mt-6 grid gap-3">
          <li><a className="link" href={`tel:+${site.whatsapp}`}>{site.phoneLabel}</a></li>
          <li><a className="link break-all" href={`mailto:${site.email}`}>{site.email}</a></li>
        </ul>
        {design && <img src={design.image} alt={`${design.name} website home page`} width="1280" height="800" className="mt-10 rounded-lg border border-line max-lg:hidden" />}
      </div>
      <div className="self-start rounded-lg border border-line p-6 sm:p-8">
        <EnquiryForm key={design?.slug} defaultSlug={design?.slug} />
      </div>
    </div>
  )
}
