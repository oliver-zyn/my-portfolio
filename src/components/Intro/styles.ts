import { styled } from 'styled-components'
import { desktopQuery } from '../../styles/breakpoints'
import { container } from '../../styles/layout'

export const IntroContainer = styled.section`
  display: flex;
  flex-direction: column;
  padding-top: calc(var(--header-height) + 2.5rem);

  /* No desktop, a abertura ocupa a primeira tela e a faixa de cores fecha a parte de baixo. */
  @media ${desktopQuery} {
    min-height: 100svh;
    padding-top: calc(var(--header-height) + clamp(1.5rem, 5vh, 4rem));
  }

  .inner {
    ${container}
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-bottom: 2.5rem;
    container-type: inline-size;

    @media ${desktopQuery} {
      padding-bottom: clamp(2.5rem, 7vh, 5rem);
    }
  }

  /* O nome ocupa a largura do conteúdo: em duas linhas no celular, numa linha só no desktop. */
  h1 {
    font-family: ${(props) => props.theme.fontDisplay};
    font-weight: 800;
    font-size: 40cqi;
    line-height: 0.86;
    color: ${(props) => props.theme.text};

    @media ${desktopQuery} {
      font-size: 21.8cqi;
      line-height: 0.84;
    }
  }

  /* A máscara de cada linha desce o bastante para não cortar a perna do y. */
  .line {
    display: block;
    overflow: hidden;
    padding-bottom: 0.2em;
    margin-bottom: -0.16em;

    @media ${desktopQuery} {
      display: inline-block;
      vertical-align: top;
    }
  }

  .line > span {
    display: block;
  }

  .info {
    display: grid;
    gap: 1.75rem;
    margin-top: 1.75rem;

    @media ${desktopQuery} {
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      column-gap: clamp(2.5rem, 5vw, 4.5rem);
      align-items: end;
      margin-top: clamp(1.5rem, 5vh, 3.5rem);
    }
  }

  .lead {
    max-width: 38ch;
    font-size: clamp(1.1875rem, 0.85rem + 0.8vw, 1.75rem);
    line-height: 1.45;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1.5rem;
    margin-bottom: 1rem;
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

  .cta ul {
    margin-left: -0.625rem;
  }

  /* Faixa de cores dos projetos, de ponta a ponta da tela. */
  .spectrum ul {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    overflow: hidden;
    list-style: none;

    @media ${desktopQuery} {
      display: flex;
      height: clamp(4.5rem, 10vh, 6.5rem);
    }
  }

  .spectrum li {
    min-width: 0;

    @media ${desktopQuery} {
      flex: 1 1 0;
      transition: flex-grow 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }
  }

  .spectrum a {
    position: relative;
    display: flex;
    align-items: flex-end;
    height: 100%;
    min-height: 3.75rem;
    padding: 0.5rem clamp(0.375rem, 2vw, 0.625rem);
    overflow: hidden;
    background: var(--project-color);
    color: ${(props) => props.theme.bg};

    &:focus-visible {
      outline: 3px solid ${(props) => props.theme.bg};
      outline-offset: -7px;
    }

    @media ${desktopQuery} {
      padding: 0.75rem 1rem;
    }
  }

  .spectrum .name {
    font-family: ${(props) => props.theme.fontDisplay};
    font-weight: 800;
    font-size: clamp(0.8125rem, 3.9vw, 0.9375rem);
    line-height: 1;
    overflow-wrap: anywhere;

    @media ${desktopQuery} {
      font-size: clamp(1.125rem, 1.45vw, 1.75rem);
    }
  }

  .spectrum img {
    display: none;
  }

  /* Com mouse, a cor escolhida se abre e mostra o print do projeto. */
  @media ${desktopQuery} and (hover: hover) {
    .spectrum li:hover,
    .spectrum li:focus-within {
      flex-grow: 2.6;
    }

    .spectrum img {
      display: block;
      position: absolute;
      top: 0.75rem;
      right: 0.75rem;
      height: calc(100% - 1.5rem);
      aspect-ratio: 4 / 3;
      object-fit: cover;
      object-position: top;
      opacity: 0;
      transform: translateY(0.5rem);
      transition: opacity 0.3s ease,
        transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .spectrum li:hover img,
    .spectrum li:focus-within img {
      opacity: 1;
      transform: none;
    }
  }
`
