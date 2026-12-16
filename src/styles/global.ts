import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  /*
    Reservas para a fonte dos títulos enquanto ela carrega (ou se não carregar). A Big Shoulders
    é bem estreita e o nome da abertura ocupa a largura toda; reduzidas, Arial e Roboto ficam
    com a mesma largura e o nome não vaza da tela.
  */
  @font-face {
    font-family: 'Big Shoulders Fallback';
    src: local('Arial Bold'), local('Arial-BoldMT'), local('Liberation Sans Bold'),
      local('LiberationSans-Bold');
    font-weight: 700 800;
    size-adjust: 66%;
  }

  @font-face {
    font-family: 'Big Shoulders Fallback Roboto';
    src: local('Roboto Bold'), local('Roboto-Bold');
    font-weight: 700 800;
    size-adjust: 79%;
  }

  :root {
    --gutter: clamp(1.25rem, 4.5vw, 6rem);
    --content-max: 1800px;
    --header-height: 4rem;
    /* Respiro vertical das seções e espaço entre as colunas da grade 7/5, iguais na página toda. */
    --section-space: clamp(4.5rem, 8vw, 9rem);
    --column-gap: clamp(2.5rem, 5vw, 4.5rem);
    /* Grão sutil, usado como fundo para as faixas escuras não ficarem chapadas. */
    --grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.168 0 0 0 -0.063'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  html {
    /* O texto cresce um pouco com a tela: 16px até ~1100px de largura, 19px em 2560px. */
    font-size: clamp(100%, 0.8rem + 0.25vw, 120%);
    scroll-behavior: smooth;
    scroll-padding-top: calc(var(--header-height) + 1rem);
    -webkit-text-size-adjust: 100%;
  }

  body {
    background: var(--grain), ${(props) => props.theme.bg};
    color: ${(props) => props.theme.text};
    font-family: ${(props) => props.theme.fontBody};
    font-size: 1rem;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    overflow-x: clip;
  }

  input,
  textarea,
  button {
    font: inherit;
    color: inherit;
  }

  button {
    cursor: pointer;
    background: none;
    border: 0;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  img {
    display: block;
    max-width: 100%;
  }

  :focus-visible {
    outline: 2px solid ${(props) => props.theme.accent};
    outline-offset: 3px;
  }

  ::selection {
    background: ${(props) => props.theme.accent};
    color: ${(props) => props.theme.bg};
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`
