import { styled } from 'styled-components'
import { desktopQuery } from '../../styles/breakpoints'
import { primaryButton } from '../../styles/buttons'
import { container, sectionSpacing } from '../../styles/layout'
import { label } from '../../styles/typography'

export const ContactContainer = styled.section`
  ${container}
  ${sectionSpacing}
  display: grid;
  gap: 2.5rem;

  @media ${desktopQuery} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: var(--column-gap);
    align-items: start;
  }

  /* A chamada ocupa a largura da coluna, como o nome na abertura. */
  .intro {
    container-type: inline-size;
  }

  h2 {
    font-family: ${(props) => props.theme.fontDisplay};
    font-weight: 800;
    font-size: 24cqi;
    line-height: 0.86;
  }

  /* Mesmo espaçamento e texto do subtítulo das outras seções. */
  .intro .lead {
    max-width: 46ch;
    margin: 1rem 0 1.5rem;
    font-size: 1.125rem;
    color: ${(props) => props.theme.muted};
  }

  .intro ul {
    margin-left: -0.625rem;
  }

  form {
    display: grid;
    gap: 1.25rem;
  }

  label {
    ${label}
    display: grid;
    gap: 0.5rem;
    color: ${(props) => props.theme.muted};
  }

  input,
  textarea {
    width: 100%;
    padding: 0.875rem 1rem;
    background: ${(props) => props.theme.surface};
    border: 1px solid ${(props) => props.theme.line};
    border-radius: 0;
    font-size: 1rem;
    font-weight: 400;
    /* O campo não herda o estilo do rótulo que o envolve. */
    line-height: 1.6;
    color: ${(props) => props.theme.text};
    letter-spacing: normal;
    text-transform: none;
    transition: border-color 0.2s ease;

    &:hover {
      border-color: ${(props) => props.theme.dim};
    }

    &:focus-visible {
      outline: none;
      border-color: ${(props) => props.theme.accent};
      box-shadow: 0 0 0 1px ${(props) => props.theme.accent};
    }
  }

  textarea {
    resize: vertical;
    min-height: 9rem;
  }

  /* Vazia, a região fica fora da tela mas na árvore de acessibilidade, para o leitor anunciar o envio. */
  .status:empty {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
  }

  .status[data-type='success'] {
    color: #7ee2a8;
  }

  .status[data-type='error'] {
    color: #ff9a9a;
  }

  button {
    ${primaryButton}
    justify-self: start;

    &:disabled {
      opacity: 0.6;
      cursor: progress;
    }
  }
`
