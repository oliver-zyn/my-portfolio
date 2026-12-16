import { motion } from 'framer-motion'
import profileImg from '../../assets/profile.webp'
import { IntroActions, introText } from './IntroActions'
import { fadeUp, rise } from './motion'
import { PortraitIntro } from './styles'

// C: retrato pequeno ao lado do nome e do texto (à direita no desktop). Nesta versão, o Sobre fica sem foto.
export function IntroPortrait() {
  return (
    <PortraitIntro id="top" aria-labelledby="intro-title">
      <motion.div {...rise(0.1)}>
        <h1 id="intro-title">Oliver Mayer</h1>
        <p className="lead">{introText}</p>
        <IntroActions />
      </motion.div>

      <motion.img
        className="photo"
        src={profileImg}
        alt="Oliver Mayer, de óculos e moletom preto"
        width={696}
        height={823}
        {...fadeUp(0.25)}
      />
    </PortraitIntro>
  )
}
