import { FooterContainer } from './styles'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <FooterContainer>
      <div className="inner">
        <p>© {currentYear} Oliver Mayer</p>
        <a href="#top">Voltar ao início</a>
      </div>
    </FooterContainer>
  )
}
