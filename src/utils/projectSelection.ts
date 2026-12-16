// Liga a faixa de cores da abertura à lista de projetos: escolher uma cor abre o projeto na lista.
const EVENT_NAME = 'portfolio:select-project'

export function projectAnchor(slug: string) {
  return `projeto-${slug}`
}

export function selectProject(slug: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT_NAME, { detail: slug }))
}

export function onProjectSelect(callback: (slug: string) => void) {
  const handler = (event: Event) =>
    callback((event as CustomEvent<string>).detail)

  window.addEventListener(EVENT_NAME, handler)
  return () => window.removeEventListener(EVENT_NAME, handler)
}
