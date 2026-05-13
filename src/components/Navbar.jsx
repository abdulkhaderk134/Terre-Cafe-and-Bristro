import { useState } from 'react'
import './Navbar.css'

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'reservations', label: 'Reserve' },
]

export default function Navbar({ activePage, setActivePage }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <button className="navbar-logo" onClick={() => setActivePage('home')}>
          <span className="logo-leaf">🌿</span>
          <span className="logo-text">Terra</span>
          <span className="logo-sub">Cafe & Bistro</span>
        </button>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map(link => (
            <li key={link.id}>
              <button
                className={`nav-link ${activePage === link.id ? 'active' : ''} ${link.id === 'reservations' ? 'nav-cta' : ''}`}
                onClick={() => { setActivePage(link.id); setMenuOpen(false) }}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  )
}