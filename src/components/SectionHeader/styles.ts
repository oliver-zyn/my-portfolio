import { styled } from 'styled-components'

export const SectionHeaderContainer = styled.header`
  margin-bottom: clamp(2rem, 4vw, 3.5rem);

  h2 {
    font-family: ${(props) => props.theme.fontDisplay};
    font-weight: 800;
    font-size: clamp(3rem, 6vw, 6.5rem);
    line-height: 0.9;
  }

  p {
    margin-top: 1rem;
    max-width: 46ch;
    font-size: 1.125rem;
    color: ${(props) => props.theme.muted};
    /* Evita uma palavra sozinha na última linha (onde o navegador suporta). */
    text-wrap: pretty;
  }
`
