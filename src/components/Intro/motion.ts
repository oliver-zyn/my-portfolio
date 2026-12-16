// O único movimento automático da página: a abertura entra em dois tempos ao carregar.
const ease = [0.22, 1, 0.36, 1] as const

// Só desliza, sem começar invisível, para o conteúdo aparecer mesmo antes da animação.
export function rise(delay = 0) {
  return {
    initial: { y: 16 },
    animate: { y: 0 },
    transition: { duration: 0.6, delay, ease },
  }
}
