import { Menu, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/clubs', label: 'Explore Clubs' },
  { to: '/categories', label: 'Categories' },
  { to: '/events', label: 'Events' },
  { to: '/assistant', label: 'AI Assistant' },
]

export default function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
    const label = links.find((l) => l.to === pathname)?.label
    document.title = label && label !== 'Home' ? `${label} · XJTLU Student Club Hub` : 'XJTLU Student Club Hub'
  }, [pathname])

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `block border-b-2 py-3 text-sm font-medium transition-colors lg:py-1 ${isActive ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'}`

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-paper">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Link to="/" className="font-display text-base font-extrabold tracking-tight">
            XJTLU <span className="font-medium text-muted">Student Club Hub</span>
          </Link>
          <button className="-mr-2 p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav id="main-nav" className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-16 border-b border-line bg-paper px-5 pb-4 lg:static lg:flex lg:gap-7 lg:border-0 lg:p-0`}>
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={navClass} onClick={() => setOpen(false)}>
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="mt-20 border-t border-line bg-white">
        <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:justify-between">
          <div>
            <p className="font-display font-extrabold">XJTLU Student Club Hub</p>
            <p className="mt-2 text-sm text-muted">Independent student project — not an official university platform.</p>
            <p className="mt-1 text-sm text-muted">All clubs, people, events and contacts are fictional demonstration content.</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {links.map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-accent-deep">{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  )
}
