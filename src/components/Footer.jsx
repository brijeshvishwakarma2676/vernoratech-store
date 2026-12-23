import { Link } from 'react-router-dom'
import { site } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="bg-plum py-12 text-white">
      <div className="wrap flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xl font-bold">{site.name}</p>
          <p className="mt-1 text-white/75">Websites for Indian businesses, built by {site.person}.</p>
        </div>
        <ul className="flex flex-col sm:items-end">
          <li><Link to="/designs" className="tap hover:underline">See all designs</Link></li>
          <li><a href={`tel:+${site.whatsapp}`} className="tap hover:underline">{site.phoneLabel}</a></li>
          <li><a href={`mailto:${site.email}`} className="tap break-all hover:underline">{site.email}</a></li>
        </ul>
      </div>
    </footer>
  )
}
