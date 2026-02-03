import { useState, useEffect } from 'react'
import './Navbar.css'

const links = [
  { label: 'About',    href: '#about'   },
  { label: 'Menu',     href: '#menu'    },
  { label: 'Pop-ups',  href: '#events'  },
  { label: 'Contact',  href: '#contact' },
]

function smoothScroll(id) {
  const el = document.querySelector(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  /* add shadow on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleLinkClick = (e, href) => {
    e.preventDefault()
    smoothScroll(href)
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">

        {/* Logo */}
        <a
          href="#"
          className="navbar__logo"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
        >
          SMOKY SOUL PIZZA
        </a>

        {/* Desktop links */}
        <ul className="navbar__links">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a href={href} onClick={(e) => handleLinkClick(e, href)}>{label}</a>
            </li>
          ))}
        </ul>

        {/* Hamburger button (mobile) */}
        <button
          className="navbar__hamburger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(prev => !prev)}
        >
          <span className="navbar__hamburger-icon" />
        </button>
      </div>

      {/* Mobile overlay */}
      <div
        className={`navbar__overlay ${menuOpen ? 'navbar__overlay--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        {/* close button */}
        <button className="navbar__close" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
          ✕
        </button>

        <ul className="navbar__overlay-links">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a href={href} onClick={(e) => handleLinkClick(e, href)}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}