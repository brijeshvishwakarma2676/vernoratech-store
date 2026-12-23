import { useState } from 'react'
import { Link } from 'react-router-dom'
import DesignCard from '../components/DesignCard.jsx'
import { businesses, getProduct, products } from '../data/products.js'
import { faqs } from '../data/site.js'
import { formatPrice } from '../lib/enquiry.js'

const steps = [
  ['Pick a website you like', 'Look through the designs and open the live site to try it on your phone.'],
  ['Tell us about your business', 'Send an enquiry on WhatsApp or email. Say what you want to keep and what to change.'],
  ['Get your own version', 'We agree the final price, then build it with your name, photos and text.'],
]

export default function HomePage() {
  const [slug, setSlug] = useState(businesses[0][1])
  const design = getProduct(slug)
  const featured = products.filter((p) => p.featured)

  return (
    <>
      <title>VernoraTech: websites for your business</title>
      <section className="bg-marigold">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:py-20">
          <div className="min-w-0">
            <h1 className="text-[clamp(2rem,10vw,3.75rem)] lg:text-5xl xl:text-6xl">
              <label htmlFor="business">I run</label>
              <span className="relative mb-2 block w-fit max-w-full">
                <select
                  id="business"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="field-sizing-content max-w-full appearance-none border-b-4 border-plum bg-transparent pr-10 leading-[1.15] font-bold"
                >
                  {businesses.map(([label, value]) => (
                    <option key={value} value={value} className="bg-white text-base">{label}</option>
                  ))}
                </select>
                <svg className="pointer-events-none absolute top-1/2 right-1 -translate-y-1/2" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
              </span>
              Make me a website like this.
            </h1>
            <p className="mt-6 max-w-md text-lg">
              These are websites we have built. Choose your business, see one that fits, and ask for your own.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={`/contact?design=${slug}`} className="btn btn-dark">I want one like this</Link>
              <Link to="/designs" className="btn btn-line">See all {products.length} designs</Link>
            </div>
          </div>
          <Link key={slug} to={`/designs/${slug}`} className="swap group block min-w-0" aria-live="polite">
            <img src={design.image} alt={`${design.name} website home page`} width="1280" height="800" fetchPriority="high" className="aspect-[16/10] w-full rounded-lg object-cover object-top shadow-[0_24px_60px_-20px_rgb(42_18_51/0.55)]" />
            <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 text-lg">
              <span className="font-bold underline-offset-4 group-hover:underline">{design.name}</span>
              <span className="font-semibold">{formatPrice(design.price)}</span>
            </span>
          </Link>
        </div>
      </section>

      <section className="wrap py-16 lg:py-24">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl">Websites you can start from</h2>
          <Link to="/designs" className="link tap">See all designs</Link>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => <DesignCard key={p.slug} design={p} />)}
        </div>
      </section>

      <section className="bg-mist py-16 lg:py-24">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">How it works</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-t-4 border-marigold pt-5">
                <h3 className="text-xl">{i + 1}. {title}</h3>
                <p className="mt-2 text-plum-soft">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:py-24">
        <div>
          <h2 className="text-3xl sm:text-4xl">Questions people ask</h2>
          <p className="mt-4 text-plum-soft">Don’t see your type of business? We can still build it.</p>
          <Link to="/contact" className="btn btn-main mt-6">Send an enquiry</Link>
        </div>
        <div className="border-t border-line">
          {faqs.map(({ q, a }) => (
            <details key={q} className="border-b border-line">
              <summary className="py-5 text-lg font-semibold">{q}</summary>
              <p className="max-w-prose pb-5 text-plum-soft">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
