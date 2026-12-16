import {
  CSSProperties,
  FocusEvent,
  PointerEvent,
  useEffect,
  useRef,
  useState,
} from 'react'
import { ArrowUpRight, CaretDown } from 'phosphor-react'

import { projects } from '../../utils/projectsData'
import { onProjectSelect, projectAnchor } from '../../utils/projectSelection'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { desktopQuery } from '../../styles/breakpoints'
import { SectionHeader } from '../SectionHeader'
import { Layout, Preview, ProjectList, ProjectsSection, Row } from './styles'

// Altura do cabeçalho mais a folga: a mesma do scroll-padding-top do html.
function headerOffset() {
  const { scrollPaddingTop } = getComputedStyle(document.documentElement)
  return parseFloat(scrollPaddingTop) || 80
}

const OPEN_DURATION = 320

function projectColor(color: string) {
  return { '--project-color': color } as CSSProperties
}

export function Projects() {
  const isDesktop = useMediaQuery(desktopQuery)
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [activeIndex, setActiveIndex] = useState<number | null>(0)
  const sectionRef = useRef<HTMLElement>(null)
  const rowRefs = useRef<(HTMLLIElement | null)[]>([])
  const scrollTimeout = useRef<number>()

  useEffect(() => () => window.clearTimeout(scrollTimeout.current), [])

  // No desktop sempre há um projeto na prévia.
  useEffect(() => {
    if (isDesktop && activeIndex === null) setActiveIndex(0)
  }, [isDesktop, activeIndex])

  // A faixa de cores da abertura escolhe um projeto: no desktop ele vai para a prévia e a
  // página desce até a lista; no celular ele abre embaixo do nome.
  useEffect(
    () =>
      onProjectSelect((slug) => {
        const index = projects.findIndex((project) => project.slug === slug)
        if (index === -1) return

        const behavior = prefersReducedMotion ? 'auto' : 'smooth'
        const row = rowRefs.current[index]

        setActiveIndex(index)
        row?.querySelector('button')?.focus({ preventScroll: true })

        window.clearTimeout(scrollTimeout.current)

        if (isDesktop) {
          sectionRef.current?.scrollIntoView({ block: 'start', behavior })
          return
        }

        // Espera o projeto que estava aberto fechar, senão a linha muda de lugar durante a rolagem.
        scrollTimeout.current = window.setTimeout(
          () => row?.scrollIntoView({ block: 'start', behavior }),
          OPEN_DURATION,
        )
      }),
    [isDesktop, prefersReducedMotion],
  )

  function handlePointerEnter(event: PointerEvent, index: number) {
    if (isDesktop && event.pointerType === 'mouse') setActiveIndex(index)
  }

  // No desktop, o foco pelo teclado (no nome ou nos links) troca a prévia.
  // No celular, o projeto só abre pelo toque ou pelo Enter, como um acordeão.
  function handleFocus(event: FocusEvent, index: number) {
    if (!isDesktop) return
    if ((event.target as HTMLElement).matches(':focus-visible')) {
      setActiveIndex(index)
    }
  }

  function handleClick(index: number) {
    if (isDesktop) {
      setActiveIndex(index)
      return
    }

    const isOpening = activeIndex !== index
    setActiveIndex(isOpening ? index : null)
    window.clearTimeout(scrollTimeout.current)

    // Ao abrir um projeto abaixo de outro aberto, a linha sobe; traz o nome de volta à tela.
    if (isOpening) {
      scrollTimeout.current = window.setTimeout(() => {
        const row = rowRefs.current[index]
        if (row && row.getBoundingClientRect().top < headerOffset()) {
          row.scrollIntoView({
            block: 'start',
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
          })
        }
      }, OPEN_DURATION)
    }
  }

  const previewIndex = activeIndex ?? 0
  const previewProject = projects[previewIndex]

  return (
    <ProjectsSection
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-title"
    >
      <SectionHeader
        id="projects-title"
        title="Projetos"
        description="Produtos próprios, sites para clientes e os primeiros estudos."
      />

      <Layout>
        <ProjectList>
          {projects.map((project, index) => {
            const isActive = activeIndex === index
            const detailsId = `${project.slug}-details`

            return (
              <Row
                key={project.slug}
                id={projectAnchor(project.slug)}
                ref={(element: HTMLLIElement | null) => {
                  rowRefs.current[index] = element
                }}
                data-active={isActive}
                style={projectColor(project.color)}
                onPointerEnter={(event: PointerEvent<HTMLLIElement>) =>
                  handlePointerEnter(event, index)
                }
                onFocus={(event: FocusEvent<HTMLLIElement>) =>
                  handleFocus(event, index)
                }
              >
                <h3 className="name-heading">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={detailsId}
                    onClick={() => handleClick(index)}
                  >
                    <span className="name">{project.title}</span>
                    <CaretDown className="caret" size={28} aria-hidden />
                  </button>
                </h3>

                <p className="meta">
                  {project.category}, {project.year}
                </p>

                <div className="details" id={detailsId}>
                  <div className="details-inner">
                    <div className="shot">
                      <img
                        src={project.imgUrl}
                        alt={project.imgAlt}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <p className="description">{project.description}</p>
                    <p className="stack">
                      <span className="sr-only">Tecnologias: </span>
                      {project.stack.join(', ')}
                    </p>
                    <ul className="links">
                      {project.demoUrl && (
                        <li>
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Abrir site
                            <ArrowUpRight size={16} aria-hidden />
                            <span className="sr-only">
                              {' '}
                              do {project.title} (abre em nova aba)
                            </span>
                          </a>
                        </li>
                      )}
                      <li>
                        <a
                          href={project.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Ver código
                          <ArrowUpRight size={16} aria-hidden />
                          <span className="sr-only">
                            {' '}
                            do {project.title} no GitHub (abre em nova aba)
                          </span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </Row>
            )
          })}
        </ProjectList>

        <Preview aria-hidden="true" style={projectColor(previewProject.color)}>
          <div className="frame">
            {projects.map((project, index) => (
              <img
                key={project.slug}
                src={project.imgUrl}
                alt=""
                loading="lazy"
                decoding="async"
                data-active={index === previewIndex}
              />
            ))}
          </div>
          <p className="description">{previewProject.description}</p>
          <p className="stack">{previewProject.stack.join(', ')}</p>
        </Preview>
      </Layout>
    </ProjectsSection>
  )
}
