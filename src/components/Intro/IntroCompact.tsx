import { motion } from 'framer-motion'
import { IntroActions, introText } from './IntroActions'
import { fadeUp, rise } from './motion'
import { CompactIntro } from './styles'

// A: abertura compacta, para a lista de projetos aparecer já na primeira tela.
export function IntroCompact() {
  return (
    <CompactIntro id="top" aria-labelledby="intro-title">
      <motion.h1 id="intro-title" {...rise(0.1)}>
        Oliver Mayer
      </motion.h1>

      <motion.div {...fadeUp(0.25)}>
        <p className="lead">{introText}</p>
        <IntroActions />
      </motion.div>
    </CompactIntro>
  )
}
