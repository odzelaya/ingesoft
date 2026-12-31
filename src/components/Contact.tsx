import { useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import Reveal from './Reveal'

const contactEmail = 'ozelaya@ingesofthn.com'
const contactPhone = '+504 0000-0000'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    const name = String(data.get('nombre') ?? '')
    const email = String(data.get('correo') ?? '')
    const phone = String(data.get('telefono') ?? '')
    const service = String(data.get('servicio') ?? '')
    const message = String(data.get('mensaje') ?? '')

    const subject = encodeURIComponent(`Consulta desde la web — ${service}`)
    const body = encodeURIComponent(
      [
        'Hola INGESOFTHN,',
        '',
        `Mi nombre es ${name}.`,
        '',
        `Correo: ${email}`,
        `Teléfono: ${phone || 'No indicado'}`,
        `Servicio de interés: ${service}`,
        '',
        'Mensaje:',
        message,
        '',
        'Enviado desde el sitio web de INGESOFTHN.',
      ].join('\n'),
    )

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
    setSent(true)
    form.reset()
  }

  return (
    <section className="contact section" id="contacto">
      <div className="contact__shade" aria-hidden="true" />
      <div className="container contact__grid">
        <Reveal className="contact__copy">
          <span className="kicker kicker--light">Hablemos</span>
          <h2>¿Tienes un proyecto en mente?</h2>
          <p>
            Cuéntanos qué necesitas y te ayudaremos a definir el siguiente paso.
            Atendemos proyectos eléctricos y desarrollo de software.
          </p>

          <div className="contact__details">
            <a className="contact-detail" href={`mailto:${contactEmail}`}>
              <span className="contact-detail__icon">
                <Mail size={19} aria-hidden="true" />
              </span>
              <span className="contact-detail__text">
                <small>Correo</small>
                <strong>{contactEmail}</strong>
              </span>
              <ArrowUpRight
                className="contact-detail__arrow"
                size={18}
                aria-hidden="true"
              />
            </a>

            

            <div className="contact-detail">
              <span className="contact-detail__icon">
                <MapPin size={19} aria-hidden="true" />
              </span>
              <span className="contact-detail__text">
                <small>Cobertura</small>
                <strong>Proyectos en sitio y colaboración remota</strong>
              </span>
            </div>
          </div>

          <p className="contact__aside">
            Nos pondremos en contacto para coordinar una primera conversación.
          </p>
        </Reveal>

        <Reveal className="contact__form-wrap" delay={100}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form__head">
              <span className="contact-form__eyebrow">Consulta</span>
              <h3>Cuéntanos sobre tu proyecto</h3>
              <p>
                Completa los datos y se abrirá tu correo con el mensaje listo
                para enviar.
              </p>
            </div>

            <div className="contact-form__grid">
              <div className="form-field">
                <label htmlFor="nombre">Nombre completo</label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  placeholder="Tu nombre"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="correo">Correo electrónico</label>
                <input
                  id="correo"
                  name="correo"
                  type="email"
                  placeholder="tu@correo.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="telefono">
                  Teléfono <span>(opcional)</span>
                </label>
                <input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  placeholder="+504 0000-0000"
                  autoComplete="tel"
                />
              </div>

              <div className="form-field">
                <label htmlFor="servicio">Servicio de interés</label>
                <select id="servicio" name="servicio" defaultValue="" required>
                  <option value="" disabled>
                    Selecciona un servicio
                  </option>
                  <option value="Diseño eléctrico">Diseño eléctrico</option>
                  <option value="Redes de distribución">
                    Redes de distribución
                  </option>
                  <option value="Transformadores">Transformadores</option>
                  <option value="Desarrollo de software">
                    Desarrollo de software
                  </option>
                  <option value="Simcat">Simcat</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>

              <div className="form-field form-field--full">
                <label htmlFor="mensaje">Mensaje</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={4}
                  placeholder="Cuéntanos brevemente sobre tu proyecto o necesidad."
                  required
                />
              </div>
            </div>

            <button className="btn btn--primary contact-form__submit" type="submit">
              Enviar consulta
              <Send size={17} aria-hidden="true" />
            </button>

            <p className="contact-form__note">
              Al enviar se abrirá tu cliente de correo. También puedes escribir
              directamente a{' '}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
            </p>

            {sent && (
              <p className="contact-form__status" role="status">
                <CheckCircle2 size={17} aria-hidden="true" />
                Tu mensaje está listo en el cliente de correo. Si no se abrió,
                escríbenos directamente al correo indicado.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
