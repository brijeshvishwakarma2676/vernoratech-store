import { Link, useSearchParams } from 'react-router-dom'
import DesignCard from '../components/DesignCard.jsx'
import { categories, products } from '../data/products.js'

const sorters = {
  low: (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity),
  high: (a, b) => (b.price ?? -1) - (a.price ?? -1),
}

export default function DesignsPage() {
  const [params, setParams] = useSearchParams()
  const type = params.get('type') ?? ''
  const query = params.get('q') ?? ''
  const sort = params.get('sort') ?? ''

  const update = (key, value) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    }, { replace: true, preventScrollReset: true })

  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = products.filter((p) => {
    const text = `${p.name} ${p.category} ${p.summary} ${p.keywords}`.toLowerCase()
    return (!type || p.category === type) && words.every((w) => text.includes(w))
  })
  if (sorters[sort]) shown.sort(sorters[sort])

  return (
    <div className="wrap py-12 lg:py-16">
      <title>Website designs | VernoraTech</title>
      <h1 className="text-4xl sm:text-5xl">Find a website you like</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-[1fr_14rem]">
        <label className="font-medium">
          Search
          <input type="search" value={query} onChange={(e) => update('q', e.target.value)} placeholder="Try gym, clinic or export" className="field font-normal placeholder:text-plum-soft" />
        </label>
        <label className="font-medium">
          Sort by
          <select value={sort} onChange={(e) => update('sort', e.target.value)} className="field font-normal">
            <option value="">Our order</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>
      <div className="mt-5 flex gap-2 max-sm:-mx-5 max-sm:overflow-x-auto max-sm:px-5 max-sm:py-1 sm:flex-wrap" role="group" aria-label="Type of business">
        {['', ...categories].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={type === c}
            onClick={() => update('type', c)}
            className="min-h-11 shrink-0 rounded-lg border border-line px-4 font-medium hover:border-plum aria-pressed:border-plum aria-pressed:bg-plum aria-pressed:text-white"
          >
            {c || 'All'}
          </button>
        ))}
      </div>
      <p className="mt-8 text-plum-soft" role="status">{shown.length} {shown.length === 1 ? 'design' : 'designs'}</p>
      {shown.length > 0 ? (
        <div className="mt-5 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => <DesignCard key={p.slug} design={p} />)}
        </div>
      ) : (
        <div className="mt-5 rounded-lg bg-mist p-8">
          <h2 className="text-2xl">No design matches that yet</h2>
          <p className="mt-2">We can still build it. Clear the search to see every design, or tell us what you need.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-main">Send an enquiry</Link>
            <button type="button" className="btn btn-line" onClick={() => setParams({}, { replace: true })}>Clear search</button>
          </div>
        </div>
      )}
    </div>
  )
}
