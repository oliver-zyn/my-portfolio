// Posts do dev.to. A requisição é compartilhada: quem pedir de novo recebe a mesma resposta,
// e só uma falha (ou o tempo esgotado) libera uma nova tentativa.
export interface DevToArticle {
  id: number
  title: string
  description: string
  published_at: string
  reading_time_minutes: number
  url: string
  cover_image: string | null
}

const DEV_TO_URL = import.meta.env.VITE_DEV_TO_URL
const TIMEOUT_MS = 10000

// Sem per_page, a API devolve uma página de 30 artigos; com a página cheia, pode haver mais.
const perPage = DEV_TO_URL?.match(/[?&]per_page=(\d+)/)?.[1]
export const DEV_TO_PAGE_SIZE = perPage ? Number(perPage) : 30

type Listener = (articles: DevToArticle[]) => void

let request: Promise<DevToArticle[]> | null = null
const listeners = new Set<Listener>()

async function requestArticles() {
  if (!DEV_TO_URL) throw new Error('VITE_DEV_TO_URL não configurada')

  const response = await fetch(DEV_TO_URL, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!response.ok) throw new Error(`dev.to respondeu ${response.status}`)

  return (await response.json()) as DevToArticle[]
}

export function fetchDevToArticles() {
  if (!request) {
    request = requestArticles()
    request.then(
      (articles) => listeners.forEach((listener) => listener(articles)),
      () => {
        request = null
      },
    )
  }

  return request
}

// Avisa quando uma requisição dá certo, inclusive a nova tentativa feita por outro componente.
export function onDevToArticles(listener: Listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
