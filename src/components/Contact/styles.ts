import { styled } from 'styled-components'
import { desktopQuery } from '../../styles/breakpoints'
import { container, sectionSpacing } from '../../styles/layout'

export const ContactContainer = styled.section`
  ${container}
  ${sectionSpacing}
  display: grid;
  gap: 2.5rem;

  @media ${desktopQuery} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: clamp(2.5rem, 5vw, 4.5rem);
    align-items: start;
  }

  /* A chamada ocupa a largura da coluna, como o nome na abertura. */
  .intro {
    container-type: inline-size;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  h2 {
    font-family: ${(props) => props.theme.fontDisplay};
    font-weight: 800;
    font-size: 24cqi;
    line-height: 0.86;
  }

  .availability {
    order: -1;
    margin-bottom: 1.5rem;
  }

  .intro .lead {
    max-width: 40ch;
    margin: 1.5rem 0 1rem;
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
    display: grid;
    gap: 0.5rem;
    font-size: 0.875rem;
    font-weight: 600;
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
    justify-self: start;
    padding: 0.875rem 1.5rem;
    background: ${(props) => props.theme.accent};
    color: ${(props) => props.theme.bg};
    font-weight: 600;
    transition: background-color 0.2s ease;

    &:hover:not(:disabled) {
      background: ${(props) => props.theme.text};
    }

    &:disabled {
      opacity: 0.6;
      cursor: progress;
    }
  }
`
