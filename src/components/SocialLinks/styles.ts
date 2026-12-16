import { styled } from 'styled-components'

export const SocialLinksList = styled.ul`
  display: flex;
  gap: 0.5rem;
  list-style: none;

  a {
    display: grid;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    color: ${(props) => props.theme.muted};
    transition: color 0.2s ease;

    &:hover {
      color: ${(props) => props.theme.accent};
    }
  }
`
