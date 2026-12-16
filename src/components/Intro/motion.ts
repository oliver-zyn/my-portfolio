// O único movimento automático da página: a abertura entra em dois tempos ao carregar.
const ease = [0.22, 1, 0.36, 1] as const

export function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease },
  }
}
