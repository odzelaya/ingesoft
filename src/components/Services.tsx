import {
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Database,
  Network,
  PencilRuler,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Reveal from './Reveal'

type Service = {
  number: string
  tag: string
  title: string
  description: string
  features: string[]
  footer: string
  image: string
  imageAlt: string
  icon: LucideIcon
}

const services: Service[] = [
  {
    number: '01',
    tag: 'Eléctrico',
    title: 'Diseño eléctrico',
    description:
      'Diseñamos instalaciones residenciales e industriales con criterios de seguridad, eficiencia y cumplimiento normativo.',
    features: [
      'Cálculo de cargas y demandas',
      'Planos, memorias y especificaciones',
      'Diseño de iluminación y fuerza',
    ],
    footer: 'Residencial · Industrial',
    image: '/images/service-design.jpg',
    imageAlt:
      'Plano eléctrico de referencia con herramientas de trabajo sobre una mesa',
    icon: PencilRuler,
  },
  {
    number: '02',
    tag: 'Distribución',
    title: 'Redes de distribución',
    description:
      'Proyectamos redes eléctricas en alta, media y baja tensión, desde la conceptualización hasta los detalles de construcción.',
    features: [
      'Alta, media y baja tensión',
      'Trazado y coordinación de protecciones',
      'Cálculos eléctricos y mecánicos',
    ],
    footer: 'Alta · Media · Baja tensión',
    image: '/images/service-networks.jpg',
    imageAlt:
      'Aisladores de una subestación eléctrica con conexiones de alta tensión',
    icon: Network,
  },
  {
    number: '03',
    tag: 'Potencia',
    title: 'Transformadores',
    description:
      'Seleccionamos e instalamos transformadores con la capacidad y protección que cada proyecto necesita.',
    features: [
      'Dimensionamiento y selección',
      'Montaje y conexiones',
      'Puesta en marcha y verificación',
    ],
    footer: 'Instalación · Puesta en marcha',
    image: '/images/service-transformers.jpg',
    imageAlt:
      'Transformadores eléctricos instalados en una subestación al aire libre',
    icon: Zap,
  },
]

export default function Services() {
  return (
    <section className="services section" id="servicios">
      <div className="container">
        <Reveal className="section-head">
          <div className="section-head__main">
            <span className="kicker">Servicios</span>
            <h2>Soluciones técnicas de principio a fin.</h2>
          </div>
          <p className="section-head__side">
            Cubrimos el ciclo completo de tu proyecto eléctrico y sumamos
            capacidades digitales para llevarlo un paso más allá.
          </p>
        </Reveal>

        <div className="services__grid">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <Reveal
                className="service-reveal"
                delay={index * 90}
                key={service.title}
              >
                <a className="service-card" href="#contacto">
                  <div className="service-card__media">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      width="1200"
                      height="900"
                    />
                    <span className="service-card__tag">
                      {service.number} / {service.tag}
                    </span>
                  </div>
                  <div className="service-card__body">
                    <span className="service-card__icon">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul className="check-list">
                      {service.features.map((feature) => (
                        <li key={feature}>
                          <Check size={15} aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="service-card__footer">
                      <span>{service.footer}</span>
                      <span className="round-arrow">
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="software-reveal">
          <div className="software-card">
            <div className="software-card__copy">
              <span className="badge badge--on-blue">
                <Sparkles size={14} aria-hidden="true" />
                Línea en crecimiento
              </span>
              <h3>Desarrollo de aplicaciones y bases de datos.</h3>
              <p>
                Creamos herramientas web, bases de datos y automatizaciones a la
                medida. Es una línea que sigue madurando, impulsada por nuestra
                propia experiencia construyendo Simcat.
              </p>
              <div className="software-card__chips" aria-label="Capacidades">
                <span>
                  <Code2 size={15} aria-hidden="true" /> Aplicaciones web
                </span>
                <span>
                  <Database size={15} aria-hidden="true" /> Bases de datos
                </span>
                <span>
                  <Braces size={15} aria-hidden="true" /> APIs e integraciones
                </span>
                <span>
                  <Workflow size={15} aria-hidden="true" /> Automatización
                </span>
              </div>
              <a className="btn btn--light" href="#contacto">
                Cuéntanos tu idea
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>

            <div className="software-card__visual" aria-hidden="true">
              <div className="code-window">
                <div className="code-window__bar">
                  <span className="code-window__dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="code-window__file">solucion.ts</span>
                  <span className="code-window__state">● listo</span>
                </div>
                <pre className="code-window__code">
                  <code>
                    <span className="code-muted">
                      {'// De la idea a producción'}
                    </span>
                    {'\n'}
                    <span className="code-key">const</span> solucion ={' '}
                    <span className="code-key">await</span> ingesofthn.
                    <span className="code-fn">build</span>({'{'}
                    {'\n  '}ingenieria:{' '}
                    <span className="code-string">'eléctrica'</span>,{'\n  '}
                    software: <span className="code-string">'a la medida'</span>,
                    {'\n  '}datos: <span className="code-string">'seguros'</span>,
                    {'\n'}
                    {'}'});{'\n\n'}
                    <span className="code-key">await</span> solucion.
                    <span className="code-fn">deploy</span>();
                  </code>
                </pre>
              </div>

              <div className="software-float software-float--top">
                <span className="software-float__icon">
                  <Database size={18} />
                </span>
                <span>
                  <strong>Datos conectados</strong>
                  Arquitectura escalable
                </span>
              </div>

              <div className="software-float software-float--bottom">
                <span className="software-float__icon">
                  <Workflow size={18} />
                </span>
                <span>
                  <strong>Procesos claros</strong>
                  Menos tareas manuales
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
