import { css, styled } from 'styled-components'
import { desktopQuery } from '../../styles/breakpoints'
import { container } from '../../styles/layout'

// Partes comuns às três versões da abertura: largura, botões e redes.
const introBase = css`
  ${container}

  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1.5rem;
  }

  .primary {
    padding: 0.75rem 1.25rem;
    background: ${(props) => props.theme.accent};
    color: ${(props) => props.theme.bg};
    font-weight: 600;
    transition: background-color 0.2s ease;

    &:hover {
      background: ${(props) => props.theme.text};
    }
  }

  .secondary {
    padding: 0.75rem 0;
    font-weight: 600;
    text-decoration: underline;
    text-decoration-color: ${(props) => props.theme.accent};
    text-decoration-thickness: 2px;
    text-underline-offset: 0.3em;

    &:hover {
      color: ${(props) => props.theme.accent};
    }
  }

  .cta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem 2rem;
  }

  .cta ul {
    margin-left: -0.625rem;
  }

  .lead {
    max-width: 40ch;
    font-size: clamp(1.125rem, 0.9rem + 0.5vw, 1.375rem);
    line-height: 1.5;
  }
`

const name = css`
  font-family: ${(props) => props.theme.fontDisplay};
  font-weight: 800;
  font-size: clamp(3.5rem, 6vw, 6.5rem);
  line-height: 0.9;
`

// A: abertura compacta. Nome e texto numa faixa baixa; a lista de projetos já aparece na primeira tela.
export const CompactIntro = styled.section`
  ${introBase}
  display: grid;
  gap: 1.5rem;
  padding-top: calc(var(--header-height) + 2.5rem);

  @media ${desktopQuery} {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: clamp(2.5rem, 5vw, 4.5rem);
    align-items: end;
    padding-top: calc(var(--header-height) + clamp(2.5rem, 7vh, 5rem));
  }

  h1 {
    ${name}
  }

  .cta {
    margin-top: 1.5rem;
  }
`

// B: o destaque é uma frase sobre o trabalho; o nome fica pequeno, em cima.
export const StatementIntro = styled.section`
  ${introBase}
  padding-block: calc(var(--header-height) + 3rem) 1rem;

  @media ${desktopQuery} {
    padding-block: calc(var(--header-height) + clamp(4rem, 14vh, 9rem))
      clamp(1rem, 4vh, 3rem);
  }

  /* O h1 tem o nome, pequeno, e a frase em destaque. */
  .kicker {
    display: block;
    font-size: 1.125rem;
    font-weight: 600;
    color: ${(props) => props.theme.muted};
  }

  .statement {
    display: block;
    max-width: 16em;
    margin-top: 1.25rem;
    font-family: ${(props) => props.theme.fontDisplay};
    font-weight: 800;
    font-size: clamp(2.75rem, 5.6vw, 6.25rem);
    line-height: 0.95;
  }

  .info {
    display: grid;
    gap: 1.5rem;
    margin-top: clamp(1.75rem, 5vh, 3.5rem);

    @media ${desktopQuery} {
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      column-gap: clamp(2.5rem, 5vw, 4.5rem);
      align-items: center;
    }
  }
`

// C: retrato pequeno na coluna da direita, alinhado com a prévia dos projetos.
export const PortraitIntro = styled.section`
  ${introBase}
  display: grid;
  gap: 1.75rem;
  padding-block: calc(var(--header-height) + 2.5rem) 1rem;

  @media ${desktopQuery} {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: clamp(2.5rem, 5vw, 4.5rem);
    align-items: end;
    padding-block: calc(var(--header-height) + clamp(3rem, 10vh, 7rem))
      clamp(1rem, 4vh, 3rem);
  }

  /* No celular, a foto vem antes do nome; no desktop, vai para a coluna da direita. */
  .photo {
    order: -1;
    width: 8.5rem;
    height: auto;
    aspect-ratio: 696 / 823;
    object-fit: cover;

    @media ${desktopQuery} {
      grid-column: 2;
      grid-row: 1;
      width: clamp(12rem, 17vw, 20rem);
    }
  }

  h1 {
    ${name}
  }

  .lead {
    margin-top: 1.25rem;
  }

  .cta {
    margin-top: 1.75rem;
  }
`
