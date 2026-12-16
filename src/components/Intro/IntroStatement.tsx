import { motion } from 'framer-motion'
import { IntroActions } from './IntroActions'
import { fadeUp } from './motion'
import { StatementIntro } from './styles'

// B: uma frase sobre o trabalho em destaque, com o nome pequeno em cima.
export function IntroStatement() {
  return (
    <StatementIntro id="top" aria-labelledby="intro-title">
      <motion.div {...fadeUp(0.1)}>
        <h1 id="intro-title">Oliver Mayer, desenvolvedor fullstack</h1>
        <p className="statement">
          Construo sistemas em .NET e C# no trabalho e produtos em TypeScript
          nos projetos pessoais.
        </p>
      </motion.div>

      <motion.div className="info" {...fadeUp(0.3)}>
        <p className="lead">
          Há 5 anos na Sponte, hoje parte do grupo TOTVS. Nos projetos, uso
          React, Next.js e Node.
        </p>
        <IntroActions />
      </motion.div>
    </StatementIntro>
  )
}
