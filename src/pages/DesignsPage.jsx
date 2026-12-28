import { Link, useSearchParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Dropdown from '../components/Dropdown.jsx'
import DesignCard from '../components/DesignCard.jsx'
import { categories, products } from '../data/products.js'
import { useSaved } from '../lib/saved.js'

const sorters = {
  low: (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity),
  high: (a, b) => (b.price ?? -1) - (a.price ?? -1),
}

const sortOptions = [
  { value: '', label: 'Recommended' },
  { value: 'low', label: 'Price: low to high' },
  { value: 'high', label: 'Price: high to low' },
]
const typeOptions = [
  { value: '', label: 'All businesses' },
  ...categories.map((c) => ({ value: c, label: c })),
]

export default function DesignsPage() {
  const [params, setParams] = useSearchParams()
  const type = params.get('type') ?? ''
  const query = params.get('q') ?? ''
  const sort = params.get('sort') ?? ''
  const onlySaved = params.get('saved') === '1'
  const saved = useSaved()

  const update = (key, value) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true, preventScrollReset: true },
    )

  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = products.filter((p) => {
    const text =
      `${p.name} ${p.category} ${p.summary} ${p.keywords}`.toLowerCase()
    return (
      (!type || p.category === type) &&
      (!onlySaved || saved.includes(p.slug)) &&
      words.every((w) => text.includes(w))
    )
  })
  if (Object.hasOwn(sorters, sort)) shown.sort(sorters[sort])

  return (
    <div className="wrap py-12 lg:py-16">
      <title>Website designs | VernoraTech</title>
      <p className="kicker mb-4">
        <span className="burst" />
        Website collection
      </p>
      <h1 className="text-5xl sm:text-6xl">Explore designs</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-[1fr_14rem]">
        <label className="font-medium">
          Search
          <input
            type="search"
            value={query}
            onChange={(e) => update('q', e.target.value)}
            placeholder="Try gym, clinic or export"
            className="field font-normal placeholder:text-navy-soft"
          />
        </label>
        <div className="font-medium">
          <label htmlFor="sort">Sort by</label>
          <Dropdown
            id="sort"
            className="field font-normal"
            options={sortOptions}
            value={sort}
            onChange={(v) => update('sort', v)}
          />
        </div>
      </div>
      <div className="mt-4 font-medium sm:hidden">
        <label htmlFor="type">Business type</label>
        <Dropdown
          id="type"
          className="field font-normal"
          options={typeOptions}
          value={type}
          onChange={(v) => update('type', v)}
        />
      </div>
      <div
        className="mt-5 hidden flex-wrap gap-2 sm:flex"
        role="group"
        aria-label="Type of business"
      >
        {['', ...categories].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={type === c}
            onClick={() => update('type', c)}
            className="min-h-11 shrink-0 rounded-full border border-line px-4 font-medium hover:border-navy aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
          >
            {c || 'All'}
          </button>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between">
        <div className="flex flex-wrap items-center gap-x-6">
          <p className="text-navy-soft" role="status">
            {shown.length} {onlySaved && 'saved '}
            {shown.length === 1 ? 'design' : 'designs'}
          </p>
          {!onlySaved && saved.length > 0 && (
            <button className="link tap" onClick={() => update('saved', '1')}>
              Show saved ({saved.length})
            </button>
          )}
          {onlySaved && saved.length > 0 && (
            <Link to={`/contact?design=${saved[0]}`} className="link tap">
              Ask about {saved.length === 1 ? 'this design' : `these ${saved.length} designs`}
            </Link>
          )}
        </div>
        {(type || query || sort || onlySaved) && (
          <button
            className="link tap"
            onClick={() => setParams({}, { replace: true })}
          >
            Reset filters
          </button>
        )}
      </div>
      {shown.length > 0 ? (
        <div className="mt-5 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <h2 className="sr-only">Matching websites</h2>{' '}
          {shown.map((p, i) => (
            <Reveal key={p.slug} order={i % 3}>
              <DesignCard design={p} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-lg bg-mist p-8">
          <h2 className="text-2xl">
            {onlySaved && saved.length === 0 ? 'No saved designs yet' : 'No design matches that yet'}
          </h2>
          <p className="mt-2">
            {onlySaved && saved.length === 0
              ? 'Tap the heart on any design to keep it here.'
              : 'We can still build it. Clear the search to see every design, or tell us what you need.'}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-main">
              Send an enquiry
            </Link>
            <button
              type="button"
              className="btn btn-line"
              onClick={() => setParams({}, { replace: true })}
            >
              See all designs
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
