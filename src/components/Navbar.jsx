import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrolled } from '../hooks/useScrollY'
import { openLeadWidget } from '../utils/widgetTrigger'

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#estimator', label: 'Estimate' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const scrolled = useScrolled(40)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('')
  const toggleRef = useRef(null)
  const solid = scrolled || menuOpen
  const textTone = solid ? 'text-charcoal' : 'text-ivory'
  const borderTone = solid ? 'border-charcoal' : 'border-ivory'

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined

    const observedIds = ['top', 'manifesto', ...links.map((l) => l.href.slice(1))]
    const navHrefSet = new Set(links.map((l) => l.href))
    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible?.target?.id) {
          const href = `#${visible.target.id}`
          setActiveHref(navHrefSet.has(href) ? href : '')
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape' && menuOpen) {
      closeMenu()
      toggleRef.current?.focus()
    }
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-400 ${
        solid ? 'bg-ivory/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
      onKeyDown={handleKeyDown}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 py-5">
        <a href="#top" className={`font-serif text-xl tracking-wide ${textTone}`}>
          AURENZA
        </a>

        <ul className={`hidden md:flex items-center gap-8 lg:gap-10 font-sans text-sm tracking-wide ${textTone}`}>
          {links.map((link) => {
            const isActive = activeHref === link.href
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className="relative py-1 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-champagne after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-champagne"
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          onClick={openLeadWidget}
          className={`hidden md:inline-block border ${borderTone} ${textTone} px-5 py-2 text-sm tracking-wide hover:bg-charcoal hover:text-ivory hover:border-charcoal transition-colors duration-300`}
        >
          AI Estimate &amp; Consult
        </button>

        <button
          ref={toggleRef}
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className={`md:hidden ${textTone}`}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {menuOpen && (
        <ul className="md:hidden bg-ivory px-6 pb-6 flex flex-col gap-4 font-sans text-base text-charcoal">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => {
                closeMenu()
                openLeadWidget()
              }}
              className="inline-block border border-charcoal px-5 py-2 text-sm"
            >
              AI Estimate &amp; Consult
            </button>
          </li>
        </ul>
      )}
    </header>
  )
}
