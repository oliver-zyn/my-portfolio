import { styled } from 'styled-components'
import { desktopQuery } from '../../styles/breakpoints'

export const AboutContainer = styled.section`
  display: grid;
  gap: 2.5rem;
  padding: 2rem 0 6rem;

  @media ${desktopQuery} {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: clamp(2.5rem, 5vw, 4.5rem);
    align-items: start;
  }

  .text > p {
    max-width: 62ch;
    font-size: 1.0625rem;
  }

  .text > p + p {
    margin-top: 1rem;
  }

  .stack-title {
    margin-top: 2.5rem;
    font-family: ${(props) => props.theme.fontDisplay};
    font-weight: 700;
    font-size: 1.75rem;
    line-height: 1;
  }

  .stack {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
    gap: 1.5rem;
    margin-top: 1.25rem;
  }

  dt {
    margin-bottom: 0.5rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid ${(props) => props.theme.line};
    font-weight: 600;
  }

  dd {
    color: ${(props) => props.theme.muted};
  }

  .photo {
    width: 100%;
    max-width: 22rem;
    height: auto;
    aspect-ratio: 560 / 662;
    object-fit: cover;

    @media ${desktopQuery} {
      justify-self: end;
      margin-top: 4.75rem;
    }
  }
`
