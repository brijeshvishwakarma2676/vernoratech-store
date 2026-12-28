import Showcase from '../components/Showcase'
import DesignWall from '../components/DesignWall'
import Reveal from '../components/Reveal'
import Arrow from '../components/Arrow'
import { Link } from 'react-router-dom'
import DesignCard from '../components/DesignCard.jsx'
import { products } from '../data/products.js'
import { faqs } from '../data/site.js'

const steps = [
  [
    'Pick a website you like',
    'Look through the designs and open the live site to try it on your phone.',
  ],
  [
    'Tell us about your business',
    'Send an enquiry on WhatsApp or email. Say what you want to keep and what to change.',
  ],
  [
    'Get your own version',
    'We agree the final price, then build it with your name, photos and text.',
  ],
]

export default function HomePage() {
  const featured = products.filter((p) => p.featured)

  return (
    <>
      <title>VernoraTech: websites for your business</title>
      <Showcase />
      <section className="wrap py-12 lg:py-16">
        <Reveal className="flex items-center justify-between gap-3">
          <h2 className="text-3xl sm:text-5xl">Featured work</h2>
          <Link
            to="/designs"
            className="tap shrink-0 gap-2 font-bold hover:underline"
          >
            View all {products.length} <Arrow />
          </Link>
        </Reveal>
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.slug} order={i % 3}>
              <DesignCard design={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <DesignWall />

      <section id="process" className="bg-mist py-16 lg:py-24">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">How it works</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <Reveal as="li" order={i} key={title} className="rounded-3xl bg-white p-7">
                <h3 className="text-xl">
                  <span className="mb-5 block text-4xl text-blue">
                    0{i + 1}
                  </span>
                  {title}
                </h3>
                <p className="mt-2 text-navy-soft">{text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:py-24">
        <div>
          <h2 className="text-3xl sm:text-4xl">Common questions</h2>
          <p className="mt-4 text-navy-soft">
            Don’t see your type of business? We can still build it.
          </p>
          <Link to="/contact" className="btn btn-main mt-6">
            Send an enquiry
          </Link>
        </div>
        <div className="border-t border-line">
          {faqs.map(({ q, a }) => (
            <details key={q} className="border-b border-line">
              <summary className="py-5 text-lg font-semibold">{q}</summary>
              <p className="max-w-prose pb-5 text-navy-soft">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
