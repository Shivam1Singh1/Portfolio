import { useEffect, useState } from 'react'
import { Menu, X, FileText } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import profile from '../Data/profile'

const navLinks = [
  { href: '#home', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

const Navbar = ({ isDark, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  // Only frost the bar once the page has actually moved, so the hero stays clean.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock background scrolling while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Close the sheet if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-line bg-canvas/80 py-2 backdrop-blur-xl sm:py-3'
          : 'border-b border-transparent py-3 sm:py-5'
      }`}
    >
      <nav className="shell flex items-center justify-between gap-3">
        <a href="#home" className="group flex min-w-0 items-center gap-2 sm:gap-3" aria-label={profile.name}>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent-500 to-accent2-600 font-display text-xs font-bold text-white shadow-lg shadow-accent-600/30 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10 sm:text-sm">
            {initials}
          </span>
          <span className="hidden truncate font-display text-sm font-semibold text-body sm:block">
            {profile.name}
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="relative rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:text-body
                           after:absolute after:bottom-1 after:left-1/2 after:h-px after:w-0 after:-translate-x-1/2
                           after:bg-accent-500 after:transition-all after:duration-300 hover:after:w-1/2"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />

          {profile.links.resume && (
            <a
              href={profile.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost hidden !px-4 !py-2 lg:inline-flex"
            >
              <FileText className="h-4 w-4" />
              Resume
            </a>
          )}

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="icon-btn md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        className={`overflow-hidden bg-canvas/95 backdrop-blur-xl transition-[max-height] duration-300 md:hidden ${
          open ? 'max-h-[30rem] border-t border-line' : 'max-h-0'
        }`}
      >
        <ul className="shell flex flex-col py-1">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-3.5 text-muted transition-colors hover:text-accent-500"
              >
                {label}
              </a>
            </li>
          ))}
          {profile.links.resume && (
            <li>
              <a
                href={profile.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="block py-3.5 font-medium text-accent-500"
              >
                Resume
              </a>
            </li>
          )}
        </ul>
      </div>
    </header>
  )
}

export default Navbar
