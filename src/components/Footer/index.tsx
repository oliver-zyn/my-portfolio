import { projects } from '../../utils/projectsData'
import { FooterContainer } from './styles'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <FooterContainer>
      <div className="colors" aria-hidden="true">
        {projects.map((project) => (
          <span key={project.slug} style={{ background: project.color }} />
        ))}
      </div>

      <div className="inner">
        <p>© {currentYear} Oliver Mayer</p>
        <a href="#top">Voltar ao início</a>
      </div>
    </FooterContainer>
  )
}
