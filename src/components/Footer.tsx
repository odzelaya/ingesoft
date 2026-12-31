import { ArrowUp, ArrowUpRight, Mail, Phone } from 'lucide-react'
import { Logo } from './Logo'

const exploreLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Simcat', href: '#simcat' },
  { label: 'Proceso', href: '#proceso' },
]

const serviceLinks = [
  { label: 'Diseño eléctrico', href: '#servicios' },
  { label: 'Redes de distribución', href: '#servicios' },
  { label: 'Transformadores', href: '#servicios' },
  { label: 'Desarrollo de software', href: '#servicios' },
]

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a
              className="brand-link"
              href="#inicio"
            >
              <Logo />
              <span className="sr-only">Ir al inicio</span>
            </a>
            <p>
              Ingeniería eléctrica y software para proyectos que necesitan
              precisión.
            </p>
            <a className="footer__mail" href="mailto:ozelaya@ingesofthn.com">
              <Mail size={16} aria-hidden="true" />
              ozelaya@ingesofthn.com
            </a>
          </div>

          <nav className="footer__col" aria-label="Explora">
            <span className="footer__col-title">Explora</span>
            {exploreLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <nav className="footer__col" aria-label="Servicios">
            <span className="footer__col-title">Servicios</span>
            {serviceLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer__col footer__col--contact">
            <span className="footer__col-title">Contacto</span>
            <a href="mailto:ozelaya@ingesofthn.com">
              <Mail size={15} aria-hidden="true" />
              Escríbenos
            </a>
            <a className="footer__cta" href="#contacto">
              Hablemos de tu proyecto
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {currentYear} INGESOFTHN. Todos los derechos reservados.
          </span>
          <span className="footer__made">
            Hecho con energía y código.
          </span>
          <button
            type="button"
            className="footer__top-button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Volver arriba
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
