import { Link } from 'react-router-dom'
import { formatPrice } from '../lib/enquiry.js'

export default function DesignCard({ design }) {
  return (
    <article className="group relative">
      <div className="overflow-hidden rounded-lg border border-line bg-mist">
        <img
          src={design.image}
          alt={`${design.name} website home page`}
          width="1280"
          height="800"
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-xl">
          <Link to={`/designs/${design.slug}`} className="decoration-marigold decoration-[3px] underline-offset-4 after:absolute after:inset-0 group-hover:underline">
            {design.name}
          </Link>
        </h3>
        <p className="shrink-0 font-semibold">{formatPrice(design.price)}</p>
      </div>
      <p className="mt-1 text-plum-soft">{design.category}</p>
    </article>
  )
}
