import { SectionHeader } from '../SectionHeader'
import profileImg from '../../assets/profile.webp'
import { AboutContainer } from './styles'

const stackGroups = [
  {
    title: '.NET e C#, no trabalho',
    items: ['C#', 'ASP.NET', 'VB.NET', 'SQL Server', 'Azure DevOps', 'Jenkins'],
  },
  {
    title: 'Ecossistema JavaScript, nos projetos',
    items: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Tailwind CSS'],
  },
]

export function About() {
  return (
    <AboutContainer id="about" aria-labelledby="about-title">
      <div className="inner">
        <div className="photo">
          <img
            src={profileImg}
            alt="Oliver Mayer, de óculos e moletom preto"
            width={696}
            height={823}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="text">
          <SectionHeader id="about-title" title="Sobre" />

          <p className="lead">
            Sou o Oliver, desenvolvedor fullstack. Há 5 anos trabalho na Sponte,
            que hoje faz parte do grupo TOTVS.
          </p>
          <p>
            No dia a dia, desenvolvo e mantenho sistemas ERP e cuido das
            integrações com vários gateways de pagamento, com foco em processar
            transações de forma confiável. Nos projetos pessoais, uso o
            ecossistema JavaScript para tirar ideias do papel, como os projetos
            acima.
          </p>

          <h3 className="sr-only">Stack</h3>
          <dl className="stack">
            {stackGroups.map((group) => (
              <div key={group.title}>
                <dt>{group.title}</dt>
                {group.items.map((item) => (
                  <dd key={item}>{item}</dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </AboutContainer>
  )
}
