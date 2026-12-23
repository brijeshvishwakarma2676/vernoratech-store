import { Link, Navigate, useParams } from 'react-router-dom'
import DesignCard from '../components/DesignCard.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { getProduct, products } from '../data/products.js'
import { formatPrice } from '../lib/enquiry.js'

export default function DesignPage() {
  const { slug } = useParams()
  const design = getProduct(slug)
  if (!design) return <Navigate to="/designs" replace />

  const others = products.filter((p) => p.slug !== slug)
  const related = [...others.filter((p) => p.category === design.category), ...others.filter((p) => p.category !== design.category)].slice(0, 3)

  return (
    <>
      <title>{`${design.name} | VernoraTech`}</title>
      <div className="bg-mist">
        <div className="wrap py-8 lg:py-12">
          <Link to="/designs" className="link tap">All designs</Link>
          <div className="mt-4 flex items-end gap-3 sm:gap-8">
            <img src={design.image} alt={`${design.name} website on a computer`} width="1280" height="800" className="aspect-[16/10] w-full min-w-0 flex-1 rounded-lg object-cover object-top shadow-xl shadow-plum/15" />
            {design.mobileImage && (
              <img src={design.mobileImage} alt={`${design.name} website on a phone`} width="390" height="780" className="w-[23%] shrink-0 sm:w-1/5 rounded-lg border-2 border-plum shadow-xl shadow-plum/15 sm:rounded-2xl sm:border-4" />
            )}
          </div>
        </div>
      </div>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-2 lg:gap-20 lg:py-16">
        <div>
          <p className="text-plum-soft">{design.category}</p>
          <h1 className="mt-1 text-4xl sm:text-5xl">{design.name}</h1>
          <p className="mt-4 text-2xl font-semibold">{formatPrice(design.price)}</p>
          <p className="mt-5 max-w-prose text-lg">{design.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#enquire" className="btn btn-main lg:hidden">I want one like this</a>
            {design.liveUrl && <a href={design.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">Open live site</a>}
          </div>
          <h2 className="mt-10 text-2xl">What it has</h2>
          <ul className="mt-4 border-t border-line">
            {design.features.map((f) => <li key={f} className="border-b border-line py-3">{f}</li>)}
          </ul>
        </div>
        <section id="enquire" className="min-w-0 self-start rounded-lg border border-line p-5 sm:p-8">
          <h2 className="text-3xl">I want one like this</h2>
          <p className="mt-2 mb-6 text-plum-soft">Send your details. There is nothing to pay now.</p>
          <EnquiryForm key={slug} design={design} />
        </section>
      </div>

      <section className="wrap pb-20">
        <h2 className="text-3xl">More designs</h2>
        <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 sm:max-lg:*:last:hidden lg:grid-cols-3">
          {related.map((p) => <DesignCard key={p.slug} design={p} />)}
        </div>
      </section>
    </>
  )
}
