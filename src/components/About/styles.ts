import { styled } from 'styled-components'
import { desktopQuery } from '../../styles/breakpoints'
import { container, sectionSpacing } from '../../styles/layout'

// A única faixa clara da página. O fundo cinza-claro da foto se integra a ela.
export const AboutContainer = styled.section`
  background: ${(props) => props.theme.paper};
  color: ${(props) => props.theme.bg};

  .inner {
    ${container}
    display: grid;

    @media ${desktopQuery} {
      grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
      column-gap: clamp(2.5rem, 5vw, 4.5rem);
    }
  }

  /* No celular a foto ocupa a tela de lado a lado; no desktop, a altura toda da faixa. */
  .photo {
    margin-inline: calc(-1 * var(--gutter));

    @media ${desktopQuery} {
      margin-inline: 0;
    }
  }

  .photo img {
    width: 100%;
    height: auto;
    aspect-ratio: 696 / 823;
    object-fit: cover;
    object-position: 50% 25%;

    @media ${desktopQuery} {
      height: 100%;
      aspect-ratio: auto;
    }
  }

  .text {
    padding-block: 3rem 4.5rem;

    @media ${desktopQuery} {
      ${sectionSpacing}
    }
  }

  .lead {
    max-width: 30ch;
    font-size: clamp(1.375rem, 1rem + 1vw, 2.125rem);
    font-weight: 500;
    line-height: 1.3;
  }

  .lead + p {
    max-width: 60ch;
    margin-top: 1.5rem;
    font-size: 1.0625rem;
    color: ${(props) => props.theme.paperMuted};
  }

  /* A stack em tipo grande, como os nomes dos projetos. */
  .stack {
    display: grid;
    gap: 2rem;
    margin-top: clamp(2.5rem, 5vw, 4rem);
  }

  .stack div {
    display: flex;
    flex-wrap: wrap;
    gap: 0.125rem 0.75em;
    padding-top: 1rem;
    border-top: 1px solid ${(props) => props.theme.paperLine};
    font-family: ${(props) => props.theme.fontDisplay};
    font-weight: 700;
    font-size: clamp(2rem, 3vw, 3.25rem);
    line-height: 1.05;
  }

  dt {
    flex-basis: 100%;
    margin-bottom: 0.5rem;
    font-family: ${(props) => props.theme.fontBody};
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.4;
    color: ${(props) => props.theme.paperMuted};
  }
`
