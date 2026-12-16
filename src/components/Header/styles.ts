import { styled } from 'styled-components'

export const SkipLink = styled.a`
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 200;
  padding: 0.5rem 1rem;
  background: ${(props) => props.theme.accent};
  color: ${(props) => props.theme.bg};
  font-weight: 600;
  transform: translateY(-200%);

  &:focus-visible {
    transform: none;
  }
`

export const HeaderContainer = styled.header<{ $scrolled: boolean }>`
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  background: ${(props) =>
    props.$scrolled ? 'rgba(12, 26, 36, 0.94)' : 'transparent'};
  border-bottom: 1px solid
    ${(props) => (props.$scrolled ? props.theme.line : 'transparent')};
  transition: background-color 0.2s ease, border-color 0.2s ease;

  .inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    max-width: 1200px;
    height: 4rem;
    margin: 0 auto;
    padding: 0 clamp(1.25rem, 4vw, 3rem);
  }

  ul {
    display: flex;
    gap: clamp(0.875rem, 3vw, 2rem);
    list-style: none;
  }

  nav a {
    display: inline-block;
    padding: 0.5rem 0;
    font-size: 0.9375rem;
    font-weight: 500;
    color: ${(props) => props.theme.muted};
    transition: color 0.2s ease;

    &:hover {
      color: ${(props) => props.theme.text};
    }
  }

  @media (max-width: 399.98px) {
    .inner {
      gap: 0.75rem;
    }

    ul {
      gap: 0.75rem;
    }

    nav a {
      font-size: 0.875rem;
    }
  }
`

export const Logo = styled.a`
  font-family: ${(props) => props.theme.fontDisplay};
  font-weight: 800;
  font-size: 1.5rem;
  line-height: 1;
  white-space: nowrap;
  color: ${(props) => props.theme.text};

  span {
    color: ${(props) => props.theme.accent};
  }

  @media (max-width: 399.98px) {
    font-size: 1.25rem;
  }
`
