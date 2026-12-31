import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Gauge,
  SlidersHorizontal,
  Users,
} from 'lucide-react'
import Reveal from './Reveal'
import SimcatPreview from './SimcatPreview'

const features = [
  {
    icon: Gauge,
    title: 'Cálculo de caída de tensión',
    description: 'Parámetros técnicos de distribución, resueltos con claridad.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Parámetros flexibles',
    description: 'Tensión, longitud, corriente, calibre y material.',
  },
  {
    icon: FileText,
    title: 'Resultados organizados',
    description: 'Información directa para revisar y tomar decisiones.',
  },
  {
    icon: Users,
    title: 'Comunidad activa',
    description: 'En pruebas con una base creciente de usuarios.',
  },
]

export default function Simcat() {
  return (
    <section className="simcat-section section" id="simcat">
      <div className="simcat-section__grid" aria-hidden="true" />
      <div className="simcat-section__orb" aria-hidden="true" />

      <div className="container simcat__grid">
        <div className="simcat__copy">
          <Reveal>

            <h2>Simcat: la caída de tensión, resuelta con precisión.</h2>
            <p>
              Nuestra primera aplicación pública está diseñada para calcular
              parámetros técnicos de caída de tensión en redes de distribución
              eléctrica. Una herramienta clara, rápida y pensada para el trabajo
              diario del ingeniero.
            </p>
          </Reveal>

          <Reveal className="simcat-product" delay={100}>
            <span className="simcat-product__mark">
              <Gauge size={24} aria-hidden="true" />
            </span>
            <span>
              <strong>Simcat</strong>
              <small>Aplicación web de ingeniería</small>
            </span>
            
          </Reveal>

          <Reveal className="simcat-features" delay={160}>
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div className="simcat-feature" key={feature.title}>
                  <span className="simcat-feature__icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              )
            })}
          </Reveal>

          <Reveal className="simcat-cta" delay={220}>
            <a className="btn btn--dark" href="https://simcat.ingesofthn.com" target="_blank" rel="noopener noreferrer">
              Acceder
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            
          </Reveal>

          <Reveal className="simcat-note" delay={260}>
            <CheckCircle2 size={16} aria-hidden="true" />
            Una base sólida para las próximas aplicaciones de INGESOFTHN.
          </Reveal>
        </div>

        <Reveal className="simcat__preview" delay={120}>
          <span className="simcat__preview-label">
            <span />
            Interfaz de Simcat
          </span>
          <SimcatPreview />
        </Reveal>
      </div>
    </section>
  )
}
