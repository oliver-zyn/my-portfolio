import { css } from 'styled-components'

// O botão de destaque, igual na abertura e no formulário de contato.
export const primaryButton = css`
  padding: 0.875rem 1.5rem;
  background: ${(props) => props.theme.accent};
  color: ${(props) => props.theme.bg};
  font-weight: 600;
  transition: background-color 0.2s ease;

  &:hover:not(:disabled) {
    background: ${(props) => props.theme.text};
  }
`
