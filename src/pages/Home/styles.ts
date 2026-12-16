import { styled } from 'styled-components'

export const HomeContainer = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 clamp(1.25rem, 4vw, 3rem);

  &:focus {
    outline: none;
  }
`
