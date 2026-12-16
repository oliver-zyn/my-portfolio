import { motion } from 'framer-motion'
import { ArrowDown } from 'phosphor-react'

import profileImg from '../../assets/profile.webp'
import { SocialLinks } from '../SocialLinks'
import { rise } from './motion'
import { IntroContainer } from './styles'

// Abertura em camadas: painel de fundo, nome na vertical e a foto num card encostada no texto.
export function Intro() {
  return (
    <IntroContainer id="top" aria-labelledby="intro-title">
      <div className="panel" aria-hidden="true" />

      {/* O nome aqui é só um elemento gráfico: o h1 se apresenta e o alt da foto traz o nome completo. */}
      <div className="vertical-name" aria-hidden="true">
        <span>Oliver</span>
        <span>Mayer</span>
      </div>

      <div className="inner">
        <motion.div className="content" {...rise(0.2)}>
          <img
            className="photo"
            src={profileImg}
            alt="Oliver Mayer, de óculos e moletom preto"
            width={696}
            height={823}
          />

          <div className="statement">
            <h1 id="intro-title">
              Sou o Oliver, desenvolvedor fullstack especializado em{' '}
              <span className="key">{'C#, .NET, React e\u00a0TypeScript'}</span>
            </h1>
            {/* O ponto fica fora do h1, junto da seta: assim ela nunca vai sozinha para outra linha. */}
            <span className="end">
              .{'\u00a0'}
              <a className="scroll" href="#projects">
                <ArrowDown size={28} weight="bold" aria-hidden />
                <span className="sr-only">Ver projetos</span>
              </a>
            </span>
          </div>

          <div className="actions">
            <a className="primary" href="#contact">
              Entrar em contato
            </a>
            <SocialLinks />
          </div>
        </motion.div>
      </div>
    </IntroContainer>
  )
}
