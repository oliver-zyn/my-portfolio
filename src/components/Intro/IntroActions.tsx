import { SocialLinks } from '../SocialLinks'

export const introText =
  'Desenvolvedor fullstack. Há 5 anos construo sistemas em .NET e C# na Sponte, hoje parte do grupo TOTVS. Nos projetos pessoais, uso TypeScript, React, Next.js e Node.'

export function IntroActions() {
  return (
    <div className="cta">
      <div className="actions">
        <a className="primary" href="#projects">
          Ver projetos
        </a>
        <a className="secondary" href="#contact">
          Entrar em contato
        </a>
      </div>

      <SocialLinks />
    </div>
  )
}
