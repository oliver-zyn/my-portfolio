import { css } from 'styled-components'

// O estilo único dos rótulos pequenos: nome na abertura, categoria e ano dos projetos,
// grupos da stack, data dos posts e campos do formulário. A cor fica com cada seção.
export const label = css`
  font-family: ${(props) => props.theme.fontBody};
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`
