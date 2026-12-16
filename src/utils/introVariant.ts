// Temporário, só para a revisão local: ?intro=a, ?intro=b ou ?intro=c troca a versão da abertura.
// Antes do push fica só a versão escolhida, e este arquivo sai.
export type IntroVariant = 'a' | 'b' | 'c'

const variants: IntroVariant[] = ['a', 'b', 'c']

export function getIntroVariant(): IntroVariant {
  const value = new URLSearchParams(window.location.search).get('intro')
  return variants.find((variant) => variant === value) ?? 'a'
}
