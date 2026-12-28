import { Link } from 'react-router-dom'
import { site } from '../data/site.js'
import { telLink } from '../lib/enquiry.js'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="site-footer py-14 text-white">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 text-lg text-[#bcebff]">{site.tagline}</p>
          <Link to="/designs" className="tap mt-2 font-semibold hover:underline">
            See all designs
          </Link>
        </div>
        <div>
          <h2 className="text-lg">What we do</h2>
          <ul className="mt-3 grid gap-2 text-white/85">
            {site.services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-lg">Contact</h2>
          <ul className="mt-1">
            {site.phones.map(({ number, use }) => (
              <li key={number}>
                <a href={telLink(number)} className="tap hover:underline">
                  {number}
                </a>
                <span className="ml-3 text-sm text-[#bcebff]">{use}</span>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className="tap break-all hover:underline">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
