import { css } from 'styled-components'

// Largura do conteúdo: ocupa a tela com margens que crescem junto, até um limite para telas muito largas.
export const container = css`
  width: 100%;
  max-width: calc(var(--content-max) + 2 * var(--gutter));
  margin-inline: auto;
  padding-inline: var(--gutter);
`

// Espaço vertical das seções, proporcional à largura da tela.
export const sectionSpacing = css`
  padding-block: clamp(4.5rem, 8vw, 9rem);
`
