import { styled } from 'styled-components'
import { container } from '../../styles/layout'

export const FooterContainer = styled.footer`
  background: ${(props) => props.theme.deep};

  /* As cores dos projetos voltam numa linha fina, fechando a página como a faixa da abertura. */
  .colors {
    display: flex;
    height: 0.375rem;
  }

  .colors span {
    flex: 1;
  }

  .inner {
    ${container}
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-block: 2.5rem;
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
