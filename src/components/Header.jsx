import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { site } from '../data/site.js'
import { telLink, whatsappLink } from '../lib/enquiry.js'
import { useSaved } from '../lib/saved.js'
import Logo from './Logo.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function Header() {
  // Remembers the page the menu was opened on, so it closes itself once the next page is ready.
  // Closing on tap instead would animate while the new page is being built, which stutters.
  const { key } = useLocation()
  const [openedOn, setOpenedOn] = useState(null)
  const open = openedOn === key
  const savedCount = useSaved().length

  // While the full-screen menu is open, the page behind it cannot scroll or take focus.
  useEffect(() => {
    if (!open) return
    const page = document.documentElement
    const behind = document.querySelectorAll('main, footer')
    const wide = window.matchMedia('(min-width: 64rem)')
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpenedOn(null)
      document.getElementById('menu').focus()
    }
    const onWide = () => setOpenedOn(null)

    page.style.overflow = 'hidden'
    behind.forEach((el) => (el.inert = true))
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      page.style.overflow = ''
      behind.forEach((el) => (el.inert = false))
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  const links = [
    <NavLink to="/">Home</NavLink>,
    <NavLink to="/designs">Designs</NavLink>,
    <Link to="/#process">How it works</Link>,
    <NavLink to="/contact">Contact</NavLink>,
    savedCount > 0 && <Link to="/designs?saved=1">Saved ({savedCount})</Link>,
  ].filter(Boolean)

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <a href="#content" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <div className="wrap flex h-18 items-center justify-between gap-3 lg:h-20">
        <Link to="/" className="flex min-h-11 items-center">
          <Logo />
        </Link>
        <div className="flex items-center gap-2 lg:order-last">
          <a
            className="btn btn-dark max-sm:size-11 max-sm:min-h-11 max-sm:px-0"
            href={whatsappLink(`Hi ${site.person}, I want a website for my business.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            <span className="max-sm:sr-only">WhatsApp</span>
          </a>
          <button
            id="menu"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-controls="nav"
            aria-expanded={open}
            className="lg:hidden"
            onClick={() => setOpenedOn(open ? null : key)}
          >
            <i />
            <i />
            <i />
          </button>
        </div>
        <span className="nav-back" aria-hidden="true" />
        <nav id="nav" className={open ? 'opened' : ''} aria-label="Main">
          <ul>
            {links.map((link, i) => (
              <li key={link.props.to} style={{ '--i': i }}>
                {link}
              </li>
            ))}
          </ul>
          <p className="nav-contact" style={{ '--i': links.length }}>
            {site.phones.map(({ number, use }) => (
              <a key={number} href={telLink(number)}>
                {number}
                <span className="ml-2 text-sm opacity-75">{use}</span>
              </a>
            ))}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </nav>
      </div>
    </header>
  )
}
