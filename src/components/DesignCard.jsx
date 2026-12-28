import { Link } from 'react-router-dom'
import { rememberPicture } from '../lib/grow.js'
import { formatPrice } from '../lib/enquiry.js'
import Arrow from './Arrow'
import Preview from './Preview'
import SaveButton from './SaveButton'

export default function DesignCard({ design }) {
  return (
    <article className="relative">
      <Link
        to={'/designs/' + design.slug}
        className="group block"
        onClick={(e) => rememberPicture(e.currentTarget.querySelector('.card-shot'))}
      >
        <div className="card-shot overflow-hidden rounded-2xl border border-line bg-mist">
          <Preview
            src={design.image}
            alt=""
            width="1280"
            height="800"
            loading="lazy"
            sizes="(min-width:1280px) 384px, (min-width:1024px) 31vw, (min-width:640px) 46vw, 94vw"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <p className="mb-1 text-sm font-medium text-navy-soft">
              {design.category}
            </p>
            <h3 className="text-xl tracking-tight">{design.name}</h3>
            <p className="mt-2 font-semibold text-blue">
              {formatPrice(design.price)}
            </p>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition duration-300 group-hover:rotate-45 group-hover:bg-sky">
            <Arrow angle={-45} />
          </span>
        </div>
      </Link>
      <SaveButton
        design={design}
        className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-white shadow-md shadow-navy/20"
      />
    </article>
  )
}
