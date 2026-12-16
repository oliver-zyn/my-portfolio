import { useCallback, useEffect, useState } from 'react'
import { ArrowUpRight } from 'phosphor-react'

import { SectionHeader } from '../SectionHeader'
import { BlogContainer } from './styles'

interface DevToArticle {
  id: number
  title: string
  description: string
  published_at: string
  reading_time_minutes: number
  url: string
  cover_image: string | null
}

interface BlogPost {
  id: number
  title: string
  excerpt: string
  date: string
  readTime: string
  link: string
  cover: string | null
}

type Status = 'loading' | 'error' | 'ready'

const DEV_TO_URL = import.meta.env.VITE_DEV_TO_URL
const DEV_TO_PROFILE = 'https://dev.to/oliverzyn'
const MAX_POSTS = 6

function toBlogPost(article: DevToArticle): BlogPost {
  return {
    id: article.id,
    title: article.title,
    excerpt: article.description,
    date: new Date(article.published_at).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
    readTime: `${article.reading_time_minutes} min de leitura`,
    link: article.url,
    cover: article.cover_image,
  }
}

export function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [status, setStatus] = useState<Status>('loading')

  const loadPosts = useCallback(async (signal?: AbortSignal) => {
    setStatus('loading')

    try {
      if (!DEV_TO_URL) throw new Error('VITE_DEV_TO_URL não configurada')

      const response = await fetch(DEV_TO_URL, { signal })
      if (!response.ok) throw new Error(`dev.to respondeu ${response.status}`)

      const articles: DevToArticle[] = await response.json()
      setPosts(articles.slice(0, MAX_POSTS).map(toBlogPost))
      setStatus('ready')
    } catch (error) {
      if (signal?.aborted) return
      console.error('Erro ao carregar os posts do dev.to:', error)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    loadPosts(controller.signal)
    return () => controller.abort()
  }, [loadPosts])

  return (
    <BlogContainer id="blog" aria-labelledby="blog-title">
      <div className="inner">
        <div className="head">
          <SectionHeader
            id="blog-title"
            title="Blog"
            description="Textos que publico no dev.to."
          />

          {status === 'ready' && posts.length > 0 && (
            <a
              className="all-posts"
              href={DEV_TO_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver todos no dev.to
              <ArrowUpRight size={16} aria-hidden />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}
        </div>

        {status === 'loading' && (
          <div className="skeleton" aria-busy="true">
            <p className="sr-only">Carregando posts</p>
            <div className="cover" />
            <div className="lines">
              <span />
              <span />
              <span />
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="message">
            <p>
              Os posts não carregaram. Tente de novo ou leia direto no dev.to.
            </p>
            <div className="message-actions">
              <button type="button" onClick={() => loadPosts()}>
                Tentar de novo
              </button>
              <a
                href={DEV_TO_PROFILE}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir o dev.to
              </a>
            </div>
          </div>
        )}

        {status === 'ready' && posts.length === 0 && (
          <p className="message">Nenhum post publicado ainda.</p>
        )}

        {/* O post mais recente ganha destaque; os outros entram numa grade embaixo. */}
        {status === 'ready' && posts.length > 0 && (
          <ul className="posts">
            {posts.map((post, index) => (
              <li
                key={post.id}
                className={index === 0 ? 'featured' : undefined}
              >
                <article className={post.cover ? 'has-cover' : undefined}>
                  {post.cover && (
                    <img
                      src={post.cover}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <div className="body">
                    <p className="meta">
                      {post.date}, {post.readTime}
                    </p>
                    <h3>
                      <a
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {post.title}
                        <span className="sr-only"> (abre em nova aba)</span>
                      </a>
                    </h3>
                    <p className="excerpt">{post.excerpt}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </BlogContainer>
  )
}
