// Temporário, só para a revisão local: ?intro=indice ou ?intro=camadas troca a versão da abertura.
// Antes do push fica só a versão escolhida, e este arquivo sai.
export type IntroVariant = 'indice' | 'camadas'

const variants: IntroVariant[] = ['indice', 'camadas']

export function getIntroVariant(): IntroVariant {
  const value = new URLSearchParams(window.location.search).get('intro')
  return variants.find((variant) => variant === value) ?? 'indice'
}
