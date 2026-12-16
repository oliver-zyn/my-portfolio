import { CSSProperties, Fragment, MouseEvent } from 'react'
import { motion } from 'framer-motion'

import { projects } from '../../utils/projectsData'
import { projectAnchor, selectProject } from '../../utils/projectSelection'
import { SocialLinks } from '../SocialLinks'
import { IntroContainer } from './styles'

const nameLines = ['Oliver', 'Mayer']
const ease = [0.22, 1, 0.36, 1] as const

function handleProjectClick(
  event: MouseEvent<HTMLAnchorElement>,
  slug: string,
) {
  // Ctrl/Cmd/Shift + clique e o botão do meio continuam abrindo o link do jeito normal.
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) {
    return
  }

  event.preventDefault()
  selectProject(slug)
}

// O único movimento automático da página: o nome sobe, o texto entra e a faixa de cores sobe por último.
export function Intro() {
  return (
    <IntroContainer id="top" aria-labelledby="intro-title">
      <div className="inner">
        <h1 id="intro-title">
          {nameLines.map((line, index) => (
            <Fragment key={line}>
              {index > 0 && ' '}
              <span className="line">
                <motion.span
                  initial={{ y: '130%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.1 + index * 0.12,
                    ease,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            </Fragment>
          ))}
        </h1>

        <motion.div
          className="info"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55, ease }}
        >
          <p className="lead">
            Desenvolvedor fullstack. Há 5 anos construo sistemas em .NET e C# na
            Sponte, hoje parte do grupo TOTVS. Nos projetos pessoais, uso
            TypeScript, React, Next.js e Node.
          </p>

          <div className="cta">
            <div className="actions">
              <a className="primary" href="#projects">
                Ver projetos
              </a>
              <a className="secondary" href="#contact">
                Entrar em contato
              </a>
            </div>

            <SocialLinks />
          </div>
        </motion.div>
      </div>

      {/* As cores dos projetos, na ordem da lista. Cada uma abre o projeto lá embaixo. */}
      <nav className="spectrum" aria-label="Atalhos para os projetos">
        <ul>
          {projects.map((project, index) => (
            <motion.li
              key={project.slug}
              style={{ '--project-color': project.color } as CSSProperties}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 + index * 0.05, ease }}
            >
              <a
                href={`#${projectAnchor(project.slug)}`}
                onClick={(event) => handleProjectClick(event, project.slug)}
              >
                <span className="name">{project.title}</span>
                <img
                  src={project.imgUrl}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>
    </IntroContainer>
  )
}
