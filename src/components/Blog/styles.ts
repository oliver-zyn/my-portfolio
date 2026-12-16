import { styled } from 'styled-components'
import { desktopQuery } from '../../styles/breakpoints'
import { container, sectionSpacing } from '../../styles/layout'

// Faixa em outro tom de azul-petróleo, para separar o blog do Sobre e do Contato.
export const BlogContainer = styled.section`
  background: var(--grain), ${(props) => props.theme.surface};

  .inner {
    ${container}
    ${sectionSpacing}
  }

  .head {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 0 2rem;
    margin-bottom: clamp(2rem, 4vw, 3.5rem);
  }

  .head > header {
    margin-bottom: 0;
  }

  .posts {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 20rem), 1fr));
    gap: clamp(2rem, 3vw, 3rem);
    list-style: none;
  }

  article {
    position: relative;
    display: grid;
    gap: 1.25rem;
    align-content: start;
  }

  article img {
    width: 100%;
    aspect-ratio: 1000 / 420;
    object-fit: cover;
    background: ${(props) => props.theme.bg};
  }

  .meta {
    font-size: 0.875rem;
    color: ${(props) => props.theme.muted};
  }

  h3 {
    margin-top: 0.5rem;
    font-size: 1.375rem;
    font-weight: 600;
    line-height: 1.25;
  }

  /* O card inteiro é clicável, mas o nome do link é só o título. */
  h3 a::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  /* O contorno do foco vai na área clicável, que cobre o card inteiro. */
  h3 a:focus-visible {
    outline: none;
  }

  h3 a:focus-visible::after {
    outline: 2px solid ${(props) => props.theme.accent};
    outline-offset: 0.75rem;
  }

  article:hover h3 a {
    color: ${(props) => props.theme.accent};
  }

  .excerpt {
    max-width: 60ch;
    margin-top: 0.75rem;
    color: ${(props) => props.theme.muted};
  }

  /* O post em destaque ocupa a linha toda: capa à esquerda e texto ao lado. */
  .featured {
    grid-column: 1 / -1;
  }

  @media ${desktopQuery} {
    .featured .has-cover {
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      column-gap: clamp(2.5rem, 5vw, 4.5rem);
      align-items: center;
    }

    .featured h3 {
      font-family: ${(props) => props.theme.fontDisplay};
      font-weight: 800;
      font-size: clamp(2.25rem, 3.2vw, 3.75rem);
      line-height: 0.95;
    }

    .featured .excerpt {
      font-size: 1.125rem;
    }
  }

  .skeleton {
    display: grid;
    gap: 1.25rem;
    animation: pulse 1.6s ease-in-out infinite;

    @media ${desktopQuery} {
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      column-gap: clamp(2.5rem, 5vw, 4.5rem);
      align-items: center;
    }
  }

  .skeleton .cover {
    aspect-ratio: 1000 / 420;
    background: ${(props) => props.theme.line};
  }

  .skeleton .lines {
    display: grid;
    gap: 0.75rem;
  }

  .skeleton .lines span {
    height: 1.25rem;
    background: ${(props) => props.theme.line};
  }

  .skeleton .lines span:first-child {
    width: 40%;
    height: 0.875rem;
  }

  .skeleton .lines span:last-child {
    width: 75%;
  }

  @keyframes pulse {
    50% {
      opacity: 0.5;
    }
  }

  .message {
    max-width: 60ch;
    color: ${(props) => props.theme.muted};
  }

  .message-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 1.5rem;
    margin-top: 1rem;
  }

  .message-actions button,
  .message-actions a,
  .all-posts {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.25rem 0;
    font-weight: 600;
    color: ${(props) => props.theme.text};
    text-decoration: underline;
    text-decoration-color: ${(props) => props.theme.accent};
    text-decoration-thickness: 2px;
    text-underline-offset: 0.3em;

    &:hover {
      color: ${(props) => props.theme.accent};
    }
  }

  .all-posts {
    margin-top: 1.25rem;
  }
`
