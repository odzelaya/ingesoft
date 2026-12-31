import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Logo } from './Logo'

const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Simcat', href: '#simcat' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(scrollTop > 18)
      setProgress(scrollable > 0 ? Math.min(scrollTop / scrollable, 1) : 0)
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll)

    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`site-header ${scrolled ? 'is-scrolled' : ''} ${
          menuOpen ? 'is-open' : ''
        }`.trim()}
      >
        <div className="container nav">
          <a
            className="brand-link"
            href="#inicio"
            onClick={() => setMenuOpen(false)}
          >
            <Logo />
            <span className="sr-only">Ir al inicio</span>
          </a>

          <nav className="nav__links" aria-label="Navegación principal">
            {navigation.slice(0, 5).map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a className="btn btn--primary btn--sm nav__cta" href="#contacto">
              Cotizar proyecto
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="nav__toggle"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <span
          className="scroll-progress"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      </header>

      {menuOpen && (
        <>
          <button
            type="button"
            className="mobile-menu__backdrop"
            aria-label="Cerrar menú"
            onClick={() => setMenuOpen(false)}
          />
          <div className="mobile-menu" id="mobile-menu">
            <nav aria-label="Navegación móvil">
              {navigation.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {item.label}
                  <ArrowUpRight size={20} aria-hidden="true" />
                </a>
              ))}
            </nav>
            <div className="mobile-menu__footer">
              <a
                className="btn btn--primary"
                href="#contacto"
                onClick={() => setMenuOpen(false)}
              >
                Hablemos de tu proyecto
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a href="mailto:ozelaya@ingesofthn.com">
                ozelaya@ingesofthn.com
              </a>
            </div>
          </div>
        </>
      )}
    </>
  )
}
