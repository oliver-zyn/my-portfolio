import { IntroVariant } from '../../utils/introVariant'
import { IntroCompact } from './IntroCompact'
import { IntroPortrait } from './IntroPortrait'
import { IntroStatement } from './IntroStatement'

interface IntroProps {
  variant: IntroVariant
}

// Temporário, para a revisão local: as três versões da abertura. Antes do push fica só a escolhida.
export function Intro({ variant }: IntroProps) {
  if (variant === 'b') return <IntroStatement />
  if (variant === 'c') return <IntroPortrait />
  return <IntroCompact />
}
