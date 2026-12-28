import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Preview from '../components/Preview'
import { Link, Navigate, useParams } from 'react-router-dom'
import DesignCard from '../components/DesignCard.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { getProduct, products } from '../data/products.js'
import { growFromCard } from '../lib/grow.js'
import { formatPrice } from '../lib/enquiry.js'
import Reveal from '../components/Reveal.jsx'
import SaveButton from '../components/SaveButton.jsx'
import ShareButton from '../components/ShareButton.jsx'

export default function DesignPage() {
  const { slug } = useParams()
  const design = getProduct(slug)
  useEffect(() => {
    if (window.location.hash === '#enquire')
      document.getElementById('enquire')?.scrollIntoView()
  }, [slug])
  if (!design) return <Navigate to="/designs" replace />

  const others = products.filter((p) => p.slug !== slug)
  const related = [
    ...others.filter((p) => p.category === design.category),
    ...others.filter((p) => p.category !== design.category),
  ].slice(0, 3)

  return (
    <>
      <title>{`${design.name} | VernoraTech`}</title>
      <div className="bg-mist">
        <div className="wrap py-8 lg:py-12">
          <Link to="/designs" className="link tap">
            All designs
          </Link>
          <div className="grid items-center gap-9 py-5 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            <Gallery key={slug} design={design} />
            <div>
              {' '}
              <p className="text-navy-soft">{design.category}</p>
              <h1 className="mt-1 text-4xl sm:text-5xl">{design.name}</h1>
              <p className="mt-4 text-2xl font-semibold">
                {formatPrice(design.price)}
              </p>
              <p className="mt-5 max-w-prose text-lg">{design.summary}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#enquire" className="btn btn-main">
                  Request a quote
                </a>
                {design.liveUrl && (
                  <a
                    href={design.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark"
                  >
                    Open live site
                  </a>
                )}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-6">
                <SaveButton design={design} label className="link tap gap-2" />
                <ShareButton key={slug} design={design} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap grid gap-12 py-12 lg:grid-cols-[4fr_6fr] lg:gap-20 lg:py-16">
        <div>
          <h2 className="text-3xl">Included features</h2>{' '}
          <ul className="mt-4 border-t border-line">
            {design.features.map((f, i) => (
              <Reveal
                as="li"
                order={i}
                key={f}
                className="border-b border-line py-4 before:mr-3 before:text-blue before:content-['✓']"
              >
                {f}
              </Reveal>
            ))}
          </ul>
        </div>
        <section
          id="enquire"
          className="min-w-0 self-start panel border border-line p-5 sm:p-8"
        >
          <h2 className="text-3xl">Request a quote</h2>
          <p className="mt-2 mb-6 text-navy-soft">
            Send your details. There is nothing to pay now.
          </p>
          <EnquiryForm key={slug} design={design} />
        </section>
      </div>

      <section className="wrap pb-20">
        <h2 className="text-3xl">More designs</h2>
        <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 sm:max-lg:*:last:hidden lg:grid-cols-3">
          {related.map((p, i) => (
            <Reveal key={p.slug} order={i}>
              <DesignCard design={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

function Gallery({ design }) {
  const [mobile, setMobile] = useState(false)
  const picture = useRef(null)
  useLayoutEffect(() => growFromCard(picture.current), [])
  return (
    <div className="mx-auto w-full max-w-4xl">
      {design.mobileImage && (
        <div className="mx-auto mb-6 flex w-fit gap-1 rounded-full border border-line bg-white p-1">
          {['Desktop', 'Mobile'].map((label, i) => (
            <button
              key={label}
              onClick={() => setMobile(Boolean(i))}
              aria-pressed={Boolean(i) === mobile}
              className="min-h-11 rounded-full px-6 font-semibold aria-pressed:bg-navy aria-pressed:text-white"
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <Preview
        src={mobile ? design.mobileImage : design.image}
        alt={design.name + (mobile ? ' on mobile' : ' on desktop')}
        mobile={mobile}
        width={mobile ? 585 : 1280}
        height={mobile ? 1170 : 800}
        sizes={mobile ? '300px' : '(max-width:1023px) 94vw, 650px'}
        instant
        ref={picture}
        className={
          'mx-auto w-full rounded-2xl shadow-xl shadow-navy/15 ' +
          (mobile ? 'max-w-[300px] border-4 border-navy' : '')
        }
      />
    </div>
  )
}
