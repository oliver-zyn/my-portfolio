import { FormEvent, useState } from 'react'
import { Availability } from '../Availability'
import { SocialLinks } from '../SocialLinks'
import { ContactContainer } from './styles'

type FormStatus =
  | { type: 'idle' }
  | { type: 'success' | 'error'; message: string }

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<FormStatus>({ type: 'idle' })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget

    setIsSubmitting(true)
    setStatus({ type: 'idle' })

    try {
      const formSpreeUrl = import.meta.env.VITE_FORM_SPREE_URL
      if (!formSpreeUrl) throw new Error('VITE_FORM_SPREE_URL não configurada')

      const response = await fetch(formSpreeUrl, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (!response.ok)
        throw new Error(`Formspree respondeu ${response.status}`)

      form.reset()
      setStatus({
        type: 'success',
        message: 'Mensagem enviada. Respondo assim que puder.',
      })
    } catch (error) {
      console.error('Erro ao enviar a mensagem:', error)
      setStatus({
        type: 'error',
        message:
          'A mensagem não foi enviada. Tente de novo ou me chame no LinkedIn.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <ContactContainer id="contact" aria-labelledby="contact-title">
      <div className="intro">
        <h2 id="contact-title">Vamos conversar</h2>
        {/* Depois do título no código, para quem navega por títulos; na tela, fica acima dele. */}
        <Availability className="availability" />
        <p className="lead">
          Conte sobre o projeto ou a vaga. Mande uma mensagem pelo formulário ou
          me chame nas redes.
        </p>
        <SocialLinks />
      </div>

      <form onSubmit={handleSubmit}>
        <label>
          Nome
          <input type="text" name="name" autoComplete="name" required />
        </label>

        <label>
          E-mail
          <input type="email" name="email" autoComplete="email" required />
        </label>

        <label>
          Mensagem
          <textarea name="message" rows={6} maxLength={500} required />
        </label>

        <p className="status" role="status" data-type={status.type}>
          {status.type !== 'idle' && status.message}
        </p>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Enviando...' : 'Enviar mensagem'}
        </button>
      </form>
    </ContactContainer>
  )
}
