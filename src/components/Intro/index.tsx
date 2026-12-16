import { motion } from 'framer-motion'
import { SocialLinks } from '../SocialLinks'
import { IntroContainer } from './styles'

const nameLines = ['Oliver', 'Mayer']
const ease = [0.22, 1, 0.36, 1] as const

// O único movimento automático da página: o nome sobe linha a linha e o texto entra depois.
export function Intro() {
  return (
    <IntroContainer id="top" aria-labelledby="intro-title">
      <h1 id="intro-title">
        {nameLines.map((line, index) => (
          <span className="line" key={line}>
            <motion.span
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 + index * 0.12, ease }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.div
        className="about-me"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.55, ease }}
      >
        <p>
          Desenvolvedor fullstack. Há 5 anos construo sistemas em .NET e C# na
          Sponte, hoje parte do grupo TOTVS. Nos projetos pessoais, uso
          TypeScript, React, Next.js e Node.
        </p>

        <div className="actions">
          <a className="primary" href="#projects">
            Ver projetos
          </a>
          <a className="secondary" href="#contact">
            Entrar em contato
          </a>
        </div>

        <SocialLinks />
      </motion.div>
    </IntroContainer>
  )
}
