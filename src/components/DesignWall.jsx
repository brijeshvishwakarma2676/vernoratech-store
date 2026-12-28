import { products } from '../data/products.js'
import Preview from './Preview'

const half = Math.ceil(products.length / 2)
const rows = [products.slice(0, half), products.slice(half)]

// Decorative: the rows slide in opposite directions as the page scrolls.
export default function DesignWall() {
  return (
    <div className="wall" aria-hidden="true">
      {rows.map((row, i) => (
        <div key={i} className="wall-row">
          {row.map((p) => (
            <Preview key={p.slug} src={p.image} alt="" width="1280" height="800" loading="lazy" sizes="(max-width: 640px) 220px, 340px" />
          ))}
        </div>
      ))}
    </div>
  )
}
