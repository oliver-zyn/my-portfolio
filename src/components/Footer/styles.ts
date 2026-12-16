import { styled } from 'styled-components'

export const FooterContainer = styled.footer`
  border-top: 1px solid ${(props) => props.theme.line};

  .inner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem clamp(1.25rem, 4vw, 3rem);
    font-size: 0.875rem;
    color: ${(props) => props.theme.muted};
  }

  a {
    padding: 0.5rem 0;
    transition: color 0.2s ease;

    &:hover {
      color: ${(props) => props.theme.text};
    }
  }
`
