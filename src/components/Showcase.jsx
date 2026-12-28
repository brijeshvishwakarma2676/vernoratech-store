import Preview from './Preview'
import Dropdown from './Dropdown'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { businesses, getProduct } from '../data/products.js'
import { rememberPicture } from '../lib/grow.js'
import { formatPrice } from '../lib/enquiry.js'
import Arrow from './Arrow'

const choices = businesses.map(([label, slug], value) => {
  const { name, image } = getProduct(slug)
  return { value, label: `I run ${label}`, note: name, image }
})

const wrap = (i) => (i + businesses.length) % businesses.length

export default function Showcase() {
  const [{ index, previous }, setSlide] = useState({ index: 1, previous: null })
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const held = useRef(false) // pointer or keyboard is on the showcase
  const design = getProduct(businesses[index][1])
  const next = wrap(index + 1)

  const show = (to) =>
    setSlide((s) => (to === s.index ? s : { index: to, previous: s.index }))
  const choose = (to) => {
    setPlaying(false)
    show(to)
  }

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => {
      if (!held.current && !document.hidden)
        setSlide((s) => ({ index: wrap(s.index + 1), previous: s.index }))
    }, 4000)
    return () => clearInterval(timer)
  }, [playing])

  // The next picture is loaded early, and the previous one stays underneath while the new one wipes in.
  const layers = [...new Set([previous, next, index])]
    .filter((i) => i !== null)
    .map((i) => ({
      i,
      item: getProduct(businesses[i][1]),
      state:
        i === index ? (previous === null ? 'now' : 'now wipe') : i === previous ? 'before' : 'after',
    }))

  const tilt = (e) => {
    if (e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', ((e.clientX - box.left) / box.width - 0.5).toFixed(3))
    e.currentTarget.style.setProperty('--y', ((e.clientY - box.top) / box.height - 0.5).toFixed(3))
  }
  const untilt = (e) => {
    e.currentTarget.style.setProperty('--x', 0)
    e.currentTarget.style.setProperty('--y', 0)
  }
  return (
    <section className="hero">
      <span className="hero-panel" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="kicker">
            <span className="burst" />
            Software development & IT solutions
          </p>
          <h1>
            Websites for
            <br />
            <em>
              your business.
              <svg viewBox="0 0 300 18" aria-hidden="true">
                <path className="swoosh" d="M3 15Q118 -9 297 10Q148 4 4 18Z" fill="#17acf0" />
              </svg>
            </em>
          </h1>
          <p className="intro">
            Pick a design you love. We’ll tailor it to your brand, your content
            and the way you work.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to="/designs" className="btn btn-main">
              Explore designs <Arrow />
            </Link>
            <Link
              to={'/contact?design=' + design.slug}
              className="tap gap-1 font-bold hover:underline"
            >
              Get a quote <Arrow angle={-45} />
            </Link>
          </div>
        </div>
        <div
          className="relative min-w-0"
          onPointerEnter={() => (held.current = true)}
          onPointerLeave={() => (held.current = false)}
          onFocus={() => (held.current = true)}
          onBlur={() => (held.current = false)}
        >
          <Link
            className="stage"
            onClick={(e) => rememberPicture(e.currentTarget.querySelector('.monitor .layers'))}
            onPointerMove={tilt}
            onPointerLeave={untilt}
            to={'/designs/' + design.slug}
            aria-label={'View ' + design.name}
          >
            <span className="monitor">
              <span className="bar">
                <i />
                <i />
                <i />
              </span>
              <span className="layers">
                {layers.map(({ i, item, state }) => (
                  <Preview
                    sizes="(max-width: 640px) 83vw, (max-width: 896px) 520px, (max-width:1280px) 47vw, 590px"
                    key={i}
                    className={state}
                    src={item.image}
                    width="1280"
                    height="800"
                    alt={i === index ? item.name : ''}
                    fetchPriority={i === index ? 'high' : 'low'}
                  />
                ))}
              </span>
            </span>
            {design.mobileImage && (
              <span className="phone">
                <span className="layers">
                  {layers
                    .filter(({ item }) => item.mobileImage)
                    .map(({ i, item, state }) => (
                      <Preview
                        mobile
                        sizes="(max-width: 640px) 20vw, 138px"
                        key={i}
                        className={state}
                        src={item.mobileImage}
                        width="585"
                        height="1170"
                        alt={i === index ? 'Mobile layout' : ''}
                      />
                    ))}
                </span>
              </span>
            )}
          </Link>
          <button
            type="button"
            className="play"
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            onClick={() => setPlaying(!playing)}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <path d={playing ? 'M2 1h3.5v12H2zM8.5 1H12v12H8.5z' : 'M3 1l10 6-10 6z'} />
            </svg>
          </button>
          <div className="controls">
            <button onClick={() => choose(wrap(index - 1))} aria-label="Previous design">
              <Arrow angle={180} />
            </button>
            <div className="min-w-0 text-center">
              <Dropdown
                aria-label="Your business"
                className="picker"
                options={choices}
                value={index}
                onChange={choose}
                onOpen={() => setPlaying(false)}
              >
                I run {businesses[index][0]}
              </Dropdown>
              <p aria-live={playing ? 'off' : 'polite'} className="text-sm text-[#bcebff]">
                {design.name} ·{' '}
                <span className="whitespace-nowrap">{formatPrice(design.price)}</span>
              </p>
            </div>
            <button onClick={() => choose(next)} aria-label="Next design">
              <Arrow />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
