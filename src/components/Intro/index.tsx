import { IntroVariant } from '../../utils/introVariant'
import { IntroIndex } from './IntroIndex'
import { IntroLayers } from './IntroLayers'

interface IntroProps {
  variant: IntroVariant
}

// Temporário, para a revisão local: as duas versões da abertura. Antes do push fica só a escolhida.
export function Intro({ variant }: IntroProps) {
  return variant === 'camadas' ? <IntroLayers /> : <IntroIndex />
}
