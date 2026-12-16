// Posts do dev.to, lidos da API pública.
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

export async function fetchDevToArticles() {
  if (!DEV_TO_URL) throw new Error('VITE_DEV_TO_URL não configurada')

  // Com o tempo limite, uma resposta travada vira erro e o Blog oferece uma nova tentativa.
  const response = await fetch(DEV_TO_URL, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!response.ok) throw new Error(`dev.to respondeu ${response.status}`)

  return (await response.json()) as DevToArticle[]
}
