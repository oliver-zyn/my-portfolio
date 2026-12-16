import { styled } from 'styled-components'

export const AvailabilityText = styled.p`
  display: flex;
  align-items: baseline;
  gap: 0.625rem;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.4;
  color: ${(props) => props.theme.text};

  /* Ponto de "disponível", no azul de destaque. */
  .dot {
    flex: none;
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: ${(props) => props.theme.accent};
    box-shadow: 0 0 0 0.25rem
      color-mix(in srgb, ${(props) => props.theme.accent} 20%, transparent);
    transform: translateY(-0.1em);
  }
`
