// Posts do dev.to. A requisição é compartilhada: quem pedir de novo recebe a mesma resposta,
// e só uma falha libera uma nova tentativa.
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

let request: Promise<DevToArticle[]> | null = null

async function requestArticles() {
  if (!DEV_TO_URL) throw new Error('VITE_DEV_TO_URL não configurada')

  const response = await fetch(DEV_TO_URL)
  if (!response.ok) throw new Error(`dev.to respondeu ${response.status}`)

  return (await response.json()) as DevToArticle[]
}

export function fetchDevToArticles() {
  if (!request) {
    request = requestArticles()
    request.catch(() => {
      request = null
    })
  }

  return request
}
