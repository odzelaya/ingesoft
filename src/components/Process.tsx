import {
  ArrowRight,
  BadgeCheck,
  DraftingCompass,
  HardHat,
  MessageSquare,
  Sparkles,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Reveal from './Reveal'

type Step = {
  number: string
  title: string
  description: string
  icon: LucideIcon
}

const steps: Step[] = [
  {
    number: '01',
    title: 'Diagnóstico',
    description:
      'Escuchamos tus necesidades, revisamos el alcance y definimos los criterios técnicos del proyecto.',
    icon: MessageSquare,
  },
  {
    number: '02',
    title: 'Diseño',
    description:
      'Desarrollamos cálculos, planos y especificaciones, cuidando seguridad, eficiencia y normativa.',
    icon: DraftingCompass,
  },
  {
    number: '03',
    title: 'Ejecución',
    description:
      'Coordinamos la instalación y el montaje con seguimiento técnico en cada etapa.',
    icon: HardHat,
  },
  {
    number: '04',
    title: 'Entrega',
    description:
      'Validamos resultados, documentamos el proyecto y acompañamos la puesta en marcha.',
    icon: BadgeCheck,
  },
]

export default function Process() {
  return (
    <section className="process section" id="proceso">
      <div className="container">
        <Reveal className="process__head">
          <div>
            <span className="kicker">Nuestro proceso</span>
            <h2>Del primer contacto a la puesta en marcha.</h2>
          </div>
          <p>
            Un flujo de trabajo transparente, con entregables claros en cada
            etapa y espacio para integrar tecnología desde el inicio.
          </p>
        </Reveal>

        <div className="process__grid">
          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <Reveal
                className="process__reveal"
                delay={index * 90}
                key={step.number}
              >
                <article className="process-step">
                  <div className="process-step__top">
                    <span className="process-step__number">{step.number}</span>
                    <span className="process-step__icon">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="process__callout">
          <div className="process__callout-copy">
            <span className="process__callout-icon">
              <Sparkles size={19} aria-hidden="true" />
            </span>
            <span>
              <strong>¿Tu proyecto también necesita software?</strong>
              Podemos integrar ambas disciplinas desde el primer día.
            </span>
          </div>
          <a className="link-arrow" href="#contacto">
            Hablemos
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
