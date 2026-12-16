import { styled } from 'styled-components'
import { desktopQuery } from '../../styles/breakpoints'
import { container, sectionSpacing, splitColumns } from '../../styles/layout'
import { label } from '../../styles/typography'

// A única faixa clara da página.
export const AboutContainer = styled.section`
  background: ${(props) => props.theme.paper};
  color: ${(props) => props.theme.bg};

  .inner {
    ${container}
    ${sectionSpacing}
  }

  /* O subtítulo do cabeçalho, no tom escuro da faixa clara. */
  header p {
    color: ${(props) => props.theme.paperMuted};
  }

  .columns {
    display: grid;
    gap: 3rem;

    @media ${desktopQuery} {
      ${splitColumns}
      align-items: start;
    }
  }

  /* O texto começa numa linha fina, como os grupos da stack ao lado. */
  .columns > div:first-child {
    padding-top: 1rem;
    border-top: 1px solid ${(props) => props.theme.paperLine};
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

  /* A stack em tipo grande, como os nomes dos projetos; os dois grupos empilhados. */
  .stack {
    display: grid;
    gap: 2rem;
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
    font-size: clamp(2rem, 2.8vw, 3.25rem);
    line-height: 1.05;
  }

  dt {
    ${label}
    flex-basis: 100%;
    margin-bottom: 0.5rem;
    color: ${(props) => props.theme.paperMuted};
  }
`
