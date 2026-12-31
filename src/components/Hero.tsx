import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero__backdrop" aria-hidden="true">
        <span className="hero__grid" />
        <span className="hero__glow hero__glow--yellow" />
        <span className="hero__glow hero__glow--blue" />
        <span className="hero__line hero__line--one" />
        <span className="hero__line hero__line--two" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <span className="eyebrow-dot" />
            Ingeniería eléctrica · Desarrollo de software
          </p>

          <h1 className="hero__title">
            <span className="hero__title-accent">Energía</span> que impulsa.
            <br />
            <span className="hero__title-blue">Tecnología</span> que transforma.
          </h1>

          <p className="hero__lead">
            Diseñamos proyectos eléctricos seguros y eficientes, y creamos
            soluciones digitales que los hacen más simples. De la ingeniería de
            potencia al software, un solo equipo.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#contacto">
              Hablemos de tu proyecto
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href="#simcat">
              Descubre Simcat
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <ul className="hero__proof" aria-label="Especialidades principales">
            <li>
              <ShieldCheck size={17} aria-hidden="true" />
              Residencial e industrial
            </li>
            <li>
              <Zap size={17} aria-hidden="true" />
              Alta, media y baja tensión
            </li>
            <li>
              <Code2 size={17} aria-hidden="true" />
              Software a la medida
            </li>
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__photo-frame">
            <div className="hero__photo">
              <img
                src="/images/hero-engineer.jpg"
                alt="Ingeniero eléctrico con casco y chaleco de seguridad frente a una torre de alta tensión"
                width="1400"
                height="1865"
                fetchPriority="high"
              />
            </div>
            <span className="hero__photo-caption">
              <Zap size={14} aria-hidden="true" />
              Energía con visión de futuro
            </span>
          </div>

          <div className="hero__tech-badge">
            <Sparkles size={15} aria-hidden="true" />
            Ingeniería + software
          </div>

          <div className="hero__app-card">
            <div className="hero__app-head">
              <span className="hero__app-logo">
                <img src="/images/logo-simcat.svg" alt="Logo de Simcat" />
              </span>
              <span className="hero__app-name">Simcat</span>
              <span className="hero__app-beta">Beta</span>
            </div>
            <span className="hero__app-label">Caída de tensión</span>
            <div className="hero__app-value">
              2.84<span>%</span>
            </div>
            <span className="hero__app-status">
              <CheckCircle2 size={14} aria-hidden="true" />
              Dentro del límite
            </span>
            <svg
              className="hero__app-chart"
              viewBox="0 0 220 42"
              aria-hidden="true"
            >
              <path
                d="M2 10c26 2 35 7 52 12s33 8 52 8 35 2 55 6 35 4 57 3"
                fill="none"
                stroke="#4c86d0"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="218" cy="39" r="3.5" fill="#e8c526" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
