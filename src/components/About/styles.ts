import { styled } from 'styled-components'
import { desktopQuery } from '../../styles/breakpoints'
import { container, sectionSpacing } from '../../styles/layout'

// A única faixa clara da página.
export const AboutContainer = styled.section`
  background: ${(props) => props.theme.paper};
  color: ${(props) => props.theme.bg};

  .inner {
    ${container}
    ${sectionSpacing}
  }

  /* Foto pequena ao lado do texto de abertura. */
  .intro {
    display: grid;
    gap: 1.5rem;

    @media ${desktopQuery} {
      grid-template-columns: auto minmax(0, 1fr);
      column-gap: clamp(2rem, 4vw, 3.5rem);
      align-items: start;
    }
  }

  .photo {
    width: 8rem;
    height: auto;
    aspect-ratio: 696 / 823;
    object-fit: cover;

    @media ${desktopQuery} {
      width: clamp(9rem, 11vw, 12.5rem);
    }
  }

  .lead {
    max-width: 32ch;
    font-size: clamp(1.375rem, 1rem + 1vw, 2.125rem);
    font-weight: 500;
    line-height: 1.3;
  }

  .body {
    max-width: 62ch;
    margin-top: 1.5rem;
    font-size: 1.0625rem;
    color: ${(props) => props.theme.paperMuted};
  }

  /* A stack em tipo grande, como os nomes dos projetos; os dois grupos lado a lado no desktop. */
  .stack {
    display: grid;
    gap: 2rem;
    margin-top: clamp(2.5rem, 5vw, 4.5rem);

    @media ${desktopQuery} {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: clamp(2.5rem, 5vw, 4.5rem);
    }
  }

  .stack div {
    display: flex;
    flex-wrap: wrap;
    align-content: start;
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
