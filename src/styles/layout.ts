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
  padding-block: var(--section-space);
`

// A grade do site no desktop: coluna larga e coluna estreita (lista e prévia nos Projetos,
// capa e texto no Blog, texto e stack no Sobre; a abertura usa só a coluna estreita, e a foto sai dela).
export const splitColumns = css`
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  column-gap: var(--column-gap);
`
