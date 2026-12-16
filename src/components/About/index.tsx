import { SectionHeader } from '../SectionHeader'
import profileImg from '../../assets/profile.webp'
import { AboutContainer } from './styles'

const stackGroups = [
  {
    title: '.NET e C#',
    items: ['C#', 'ASP.NET', 'VB.NET', 'SQL Server', 'Azure DevOps', 'Jenkins'],
  },
  {
    title: 'Ecossistema JavaScript',
    items: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Tailwind CSS'],
  },
]

export function About() {
  return (
    <AboutContainer id="about" aria-labelledby="about-title">
      <div className="text">
        <SectionHeader id="about-title" title="Sobre" />

        <p>
          Sou o Oliver, desenvolvedor fullstack. Há 5 anos trabalho na Sponte,
          que hoje faz parte do grupo TOTVS. No dia a dia, desenvolvo e mantenho
          sistemas ERP e cuido das integrações com vários gateways de pagamento,
          com foco em processar transações de forma confiável.
        </p>
        <p>
          No trabalho, a base é .NET e C#. Nos projetos pessoais, uso o
          ecossistema JavaScript para tirar ideias do papel, como os projetos
          acima.
        </p>

        <h3 className="stack-title">Stack</h3>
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

      <img
        className="photo"
        src={profileImg}
        alt="Oliver Mayer, de óculos e moletom preto"
        width={560}
        height={662}
        loading="lazy"
        decoding="async"
      />
    </AboutContainer>
  )
}
