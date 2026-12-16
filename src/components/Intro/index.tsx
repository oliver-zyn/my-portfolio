import { motion } from 'framer-motion'
import { ArrowDown } from 'phosphor-react'

import profileImg from '../../assets/profile.webp'
import { SocialLinks } from '../SocialLinks'
import { rise } from './motion'
import { IntroContainer } from './styles'

// Abertura em camadas: painel de fundo, nome na vertical e a foto num card ao lado do texto.
export function Intro() {
  return (
    <IntroContainer id="top" aria-labelledby="intro-title">
      <div className="panel" aria-hidden="true" />

      {/* O nome aqui é só um elemento gráfico; o h1 já diz quem é. */}
      <div className="vertical-name" aria-hidden="true">
        <span>Oliver</span>
        <span>Mayer</span>
      </div>

      <div className="inner">
        <motion.img
          className="photo"
          src={profileImg}
          alt="Oliver Mayer, de óculos e moletom preto"
          width={696}
          height={823}
          {...rise(0.1)}
        />

        <motion.div className="content" {...rise(0.25)}>
          <div className="statement">
            <h1 id="intro-title">
              <span className="eyebrow">
                Oliver Mayer, desenvolvedor fullstack
              </span>{' '}
              <span className="title">
                Construo sistemas em{' '}
                <span className="key">{'.NET\u00a0e\u00a0C#'}</span>, e produtos
                web em <span className="key">TypeScript</span>.
              </span>
            </h1>{' '}
            <a className="scroll" href="#projects">
              <ArrowDown size={28} weight="bold" aria-hidden />
              <span className="sr-only">Ver projetos</span>
            </a>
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
