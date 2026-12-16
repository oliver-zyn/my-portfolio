import { styled } from 'styled-components'
import { desktopQuery } from '../../styles/breakpoints'

export const IntroContainer = styled.section`
  display: grid;
  gap: 2rem;
  padding: 7.5rem 0 3rem;

  @media ${desktopQuery} {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: clamp(2.5rem, 5vw, 4.5rem);
    align-items: end;
    padding: 10rem 0 5rem;
  }

  h1 {
    font-family: ${(props) => props.theme.fontDisplay};
    font-weight: 800;
    font-size: clamp(5rem, 22vw, 11rem);
    line-height: 0.86;
    color: ${(props) => props.theme.text};
  }

  .line {
    display: block;
    overflow: hidden;
    padding-bottom: 0.04em;
  }

  .line > span {
    display: block;
  }

  .about-me {
    max-width: 34rem;
  }

  .about-me p {
    font-size: 1.125rem;
    line-height: 1.55;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1.5rem;
    margin: 1.75rem 0 1rem;
  }

  .primary {
    padding: 0.75rem 1.25rem;
    background: ${(props) => props.theme.accent};
    color: ${(props) => props.theme.bg};
    font-weight: 600;
    transition: background-color 0.2s ease;

    &:hover {
      background: ${(props) => props.theme.text};
    }
  }

  .secondary {
    padding: 0.75rem 0;
    font-weight: 600;
    text-decoration: underline;
    text-decoration-color: ${(props) => props.theme.accent};
    text-decoration-thickness: 2px;
    text-underline-offset: 0.3em;

    &:hover {
      color: ${(props) => props.theme.accent};
    }
  }

  ul {
    margin-left: -0.625rem;
  }
`
