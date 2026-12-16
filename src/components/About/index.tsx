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
              Há 5 anos desenvolvo sistemas e integrações na Sponte by Totvs.
            </p>
            <p className="body">
              Trabalho no desenvolvimento e na manutenção de sistemas ERP e na
              melhoria das integrações com vários gateways de pagamento, que
              precisam processar transações de forma confiável e escalável. Nos
              projetos pessoais, uso React, Next.js e Node, como nos projetos
              acima.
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
