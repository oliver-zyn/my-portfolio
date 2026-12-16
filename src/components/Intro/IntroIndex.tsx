import { CSSProperties, useEffect, useState } from 'react'
import { motion } from 'framer-motion'

import {
  DEV_TO_PAGE_SIZE,
  DevToArticle,
  fetchDevToArticles,
  onDevToArticles,
} from '../../utils/devTo'
import { projects } from '../../utils/projectsData'
import { SocialLinks } from '../SocialLinks'
import { rise } from './motion'
import { IndexIntro } from './styles'

const YEARS_OF_EXPERIENCE = 5

function twoDigits(value: number) {
  return String(value).padStart(2, '0')
}

// A linha guia de Projetos é feita das cores dos projetos, em partes iguais.
const projectsLeader = `linear-gradient(90deg, ${projects
  .map((project, index) => {
    const start = (index / projects.length) * 100
    const end = ((index + 1) / projects.length) * 100
    return `${project.color} ${start}% ${end}%`
  })
  .join(', ')})`

// Mesma requisição do Blog: o número de posts aparece quando ela responde,
// inclusive depois de uma nova tentativa feita pelo Blog.
function usePostCount() {
  const [count, setCount] = useState<number | null>(null)

  useEffect(() => {
    let current = true
    const update = (articles: DevToArticle[]) => {
      if (current) setCount(articles.length)
    }
    const unsubscribe = onDevToArticles(update)
    fetchDevToArticles().then(update, () => undefined)

    return () => {
      current = false
      unsubscribe()
    }
  }, [])

  return count
}

interface Entry {
  href: string
  label: string
  // Nome lido por leitor de tela, já que os pedaços da linha ficariam colados ("Sobre05anos").
  spoken: string
  count?: string
  unit?: string
  leader?: string
}

// Versão "índice": a abertura é um sumário do site, como o de um livro.
export function IntroIndex() {
  const postCount = usePostCount()
  const postUnit = postCount === 1 ? 'post' : 'posts'
  // A API devolve uma página só; com ela cheia, o total pode ser maior.
  const pageIsFull = postCount !== null && postCount >= DEV_TO_PAGE_SIZE

  const entries: Entry[] = [
    {
      href: '#projects',
      label: 'Projetos',
      spoken: `Projetos, ${projects.length} projetos`,
      count: twoDigits(projects.length),
      leader: projectsLeader,
    },
    {
      href: '#about',
      label: 'Sobre',
      spoken: `Sobre, ${YEARS_OF_EXPERIENCE} anos de experiência`,
      count: twoDigits(YEARS_OF_EXPERIENCE),
      unit: 'anos',
    },
    {
      href: '#blog',
      label: 'Blog',
      spoken:
        postCount === null
          ? 'Blog'
          : `Blog, ${postCount} ${postUnit}${pageIsFull ? ' ou mais' : ''}`,
      count:
        postCount === null
          ? undefined
          : `${twoDigits(postCount)}${pageIsFull ? '+' : ''}`,
      unit: postCount === null ? undefined : postUnit,
    },
    {
      href: '#contact',
      label: 'Contato',
      spoken: 'Contato, formulário',
      unit: 'formulário',
    },
  ]

  return (
    <IndexIntro id="top" aria-labelledby="intro-title">
      <motion.div className="title" {...rise(0.1)}>
        <h1 id="intro-title">Oliver Mayer</h1>
        <p className="role">Desenvolvedor fullstack</p>
      </motion.div>

      <motion.div className="aside" {...rise(0.2)}>
        <p>
          Há {YEARS_OF_EXPERIENCE} anos construo sistemas em .NET e C# na
          Sponte, hoje parte do grupo TOTVS. Nos projetos pessoais, uso
          TypeScript, React, Next.js e Node.
        </p>
        <div className="cta">
          <a className="primary" href="#contact">
            Entrar em contato
          </a>
          <SocialLinks />
        </div>
      </motion.div>

      <nav className="index" aria-label="Sumário">
        <ol>
          {entries.map((entry, index) => (
            <motion.li key={entry.href} {...rise(0.3 + index * 0.06)}>
              <a href={entry.href} aria-label={entry.spoken}>
                <span className="label">{entry.label}</span>
                <span
                  className="leader"
                  aria-hidden="true"
                  style={
                    entry.leader
                      ? ({ '--leader': entry.leader } as CSSProperties)
                      : undefined
                  }
                />
                {entry.count && <span className="count">{entry.count}</span>}
                {entry.unit && <span className="unit">{entry.unit}</span>}
              </a>
            </motion.li>
          ))}
        </ol>
      </nav>
    </IndexIntro>
  )
}
