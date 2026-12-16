import { motion } from 'framer-motion'
import { ArrowDown } from 'phosphor-react'

import profileImg from '../../assets/profile.webp'
import { SocialLinks } from '../SocialLinks'
import { fadeUp, rise } from './motion'
import { LayersIntro } from './styles'

// Versão "camadas": painel de fundo, nome na vertical e a foto num card sobreposto.
// Nesta versão, o Sobre fica sem foto.
export function IntroLayers() {
  return (
    <LayersIntro id="top" aria-labelledby="intro-title">
      <div className="panel" aria-hidden="true" />

      {/* O nome aqui é só um elemento gráfico; o texto do h1 já diz quem é. */}
      <div className="vertical-name" aria-hidden="true">
        <span>Oliver</span>
        <span>Mayer</span>
      </div>

      <div className="inner">
        <div className="stage">
          <motion.img
            className="photo"
            src={profileImg}
            alt="Oliver Mayer, de óculos e moletom preto"
            width={696}
            height={823}
            {...fadeUp(0.1)}
          />

          <motion.div className="text" {...rise(0.25)}>
            <h1 id="intro-title">
              Sou o Oliver Mayer, desenvolvedor fullstack. Construo sistemas em{' '}
              <span className="key">.NET e C#</span> na Sponte, hoje grupo
              TOTVS, e produtos em <span className="key">TypeScript</span> nos
              projetos pessoais.
            </h1>{' '}
            <a className="scroll" href="#projects">
              <ArrowDown size={28} weight="bold" aria-hidden />
              <span className="sr-only">Ver projetos</span>
            </a>
          </motion.div>
        </div>

        <motion.div className="extras" {...fadeUp(0.45)}>
          <a className="secondary" href="#contact">
            Entrar em contato
          </a>
          <SocialLinks />
        </motion.div>
      </div>
    </LayersIntro>
  )
}
