import { Link, NavLink } from 'react-router-dom'
import { site } from '../data/site.js'
import { whatsappLink } from '../lib/enquiry.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

const navClass = ({ isActive }) =>
  `tap font-medium decoration-marigold decoration-[3px] underline-offset-8 hover:underline ${isActive ? 'underline' : ''}`

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <div className="wrap flex h-17 items-center gap-4 sm:gap-8">
        <Link to="/" className="mr-auto flex min-h-11 items-center gap-2.5 text-xl font-bold">
          <img src="/favicon.svg" alt="" width="32" height="32" className="min-[360px]:max-[440px]:hidden" />
          <span className="max-[359px]:sr-only">{site.name}</span>
        </Link>
        <nav className="flex gap-4 sm:gap-8" aria-label="Main">
          <NavLink to="/designs" className={navClass}>Designs</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
        </nav>
        <a
          href={whatsappLink(`Hi ${site.person}, I want a website for my business.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-dark min-h-11 max-sm:px-3"
        >
          <WhatsAppIcon />
          <span className="max-sm:sr-only">WhatsApp</span>
        </a>
      </div>
    </header>
  )
}
