import { Zap } from 'lucide-react'

const items = [
  'Diseño eléctrico',
  'Redes de distribución',
  'Alta, media y baja tensión',
  'Transformadores',
  'Aplicaciones web',
  'Bases de datos',
  'Simcat',
]

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee__group" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span className="marquee__item" key={item}>
          <Zap size={15} aria-hidden="true" />
          {item}
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <section className="trust-strip" aria-label="Áreas de especialidad">
      <div className="marquee">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </section>
  )
}
