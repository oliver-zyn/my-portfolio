import { SectionHeader } from '../SectionHeader'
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

// A foto fica só na abertura.
export function About() {
  return (
    <AboutContainer id="about" aria-labelledby="about-title">
      <div className="inner">
        <SectionHeader
          id="about-title"
          title="Sobre"
          description="Quem sou e com o que trabalho."
        />

        {/* Mesma grade dos Projetos: o texto na coluna larga e a stack na estreita. */}
        <div className="columns">
          <div>
            <p className="lead">
              Sou o Oliver, desenvolvedor fullstack. Há 5 anos trabalho na
              Sponte, que hoje faz parte do grupo TOTVS.
            </p>
            <p className="body">
              No dia a dia, desenvolvo e mantenho sistemas ERP e cuido das
              integrações com vários gateways de pagamento, com foco em
              processar transações de forma confiável. Nos projetos pessoais,
              uso o ecossistema JavaScript para tirar ideias do papel, como os
              projetos acima.
            </p>
          </div>

          <div>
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
      </div>
    </AboutContainer>
  )
}
