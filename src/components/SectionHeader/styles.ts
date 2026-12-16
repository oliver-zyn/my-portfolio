import { styled } from 'styled-components'

export const SectionHeaderContainer = styled.header`
  margin-bottom: 2.5rem;

  h2 {
    font-family: ${(props) => props.theme.fontDisplay};
    font-weight: 800;
    font-size: clamp(2.25rem, 4vw, 3rem);
    line-height: 1;
    color: ${(props) => props.theme.text};
  }

  p {
    margin-top: 0.75rem;
    max-width: 46ch;
    color: ${(props) => props.theme.muted};
  }
`
