import {
  ArrowRight,
  Layers3,
  Lightbulb,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import Reveal from './Reveal'

const values = [
  {
    icon: ShieldCheck,
    title: 'Rigor técnico',
    description:
      'Cada cálculo y cada decisión se respaldan con criterio de ingeniería.',
  },
  {
    icon: Layers3,
    title: 'Visión integral',
    description:
      'Conectamos el diseño eléctrico con la tecnología que lo hace operativo.',
  },
  {
    icon: Lightbulb,
    title: 'Innovación aplicada',
    description:
      'Creamos productos propios como Simcat para simplificar el trabajo técnico.',
  },
]

export default function About() {
  return (
    <section className="about section" id="nosotros">
      <div className="about__glow" aria-hidden="true" />
      <div className="container about__grid">
        <Reveal className="about__media">
          <div className="about__photo">
            <img
              src="/images/about-team.jpg"
              alt="Ingenieros revisando equipos de control en una instalación eléctrica"
              loading="lazy"
              width="1200"
              height="901"
            />
            <span className="about__photo-shade" aria-hidden="true" />
          </div>

          <div className="about__card">
            <span className="about__card-icon">
              <Sparkles size={20} aria-hidden="true" />
            </span>
            <span>
              <strong>Ingeniería + software</strong>
              Un equipo, dos disciplinas.
            </span>
          </div>

          <span className="about__outline" aria-hidden="true" />
        </Reveal>

        <div className="about__content">
          <Reveal>
            <span className="kicker kicker--light">Quiénes somos</span>
            <h2>Precisión de ingeniería. Visión de producto.</h2>
            <p>
              INGESOFTHN es una empresa de ingeniería eléctrica que también
              desarrolla software. Unimos ambas disciplinas para entregar
              proyectos mejor planificados, documentados y preparados para el
              futuro.
            </p>
            <p>
              Nuestra experiencia en campo y el desarrollo de herramientas
              propias nos permiten resolver problemas reales con soluciones
              claras, medibles y sostenibles.
            </p>
          </Reveal>

          <Reveal className="about__values" delay={120}>
            {values.map((value) => {
              const Icon = value.icon

              return (
                <div className="about-value" key={value.title}>
                  <span className="about-value__icon">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>
                </div>
              )
            })}
          </Reveal>

          <Reveal delay={200}>
            <a className="link-arrow link-arrow--light" href="#contacto">
              Conversemos sobre tu proyecto
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
