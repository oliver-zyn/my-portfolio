// O único movimento automático da página: a abertura entra em dois tempos ao carregar.
const ease = [0.22, 1, 0.36, 1] as const

// O texto principal só desliza, sem começar invisível, para aparecer mesmo antes da animação.
export function rise(delay = 0) {
  return {
    initial: { y: 16 },
    animate: { y: 0 },
    transition: { duration: 0.6, delay, ease },
  }
}

export function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease },
  }
}
