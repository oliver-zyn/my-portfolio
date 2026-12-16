import { css, styled } from 'styled-components'
import { desktopQuery } from '../../styles/breakpoints'
import { container } from '../../styles/layout'

const primaryButton = css`
  padding: 0.75rem 1.25rem;
  background: ${(props) => props.theme.accent};
  color: ${(props) => props.theme.bg};
  font-weight: 600;
  transition: background-color 0.2s ease;

  &:hover {
    background: ${(props) => props.theme.text};
  }
`

// Painel de textura no fundo, nome na vertical cortado pela borda e a foto num card por cima.
export const IntroContainer = styled.section`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: 100svh;

  /* Foto, deslocamento do texto em relação a ela, recuo das linhas ao lado da foto
     e a altura da linha do nome, acima do título. */
  --photo: 7.5rem;
  --shift: 0rem;
  --indent: calc(var(--photo) + 0.75rem);
  --eyebrow: 3.25rem;

  @media ${desktopQuery} {
    --photo: clamp(9rem, 15vw, 16rem);
    --shift: calc(var(--photo) * 0.68);
    --indent: calc(var(--photo) * 0.32 + 0.75rem);
    --eyebrow: 2.5rem;
  }

  /* Textura de planta técnica: grade fina e planos inclinados em tons de azul-petróleo. */
  .panel {
    position: absolute;
    inset: calc(var(--header-height) + 4vh) 0 34% 0;
    z-index: -2;
    background: linear-gradient(
          to right,
          rgba(66, 211, 255, 0.07) 1px,
          transparent 1px
        )
        0 0 / 3rem 3rem,
      linear-gradient(to bottom, rgba(66, 211, 255, 0.07) 1px, transparent 1px)
        0 0 / 3rem 3rem,
      linear-gradient(
        118deg,
        #0f2432 0 34%,
        #16384a 34% 58%,
        #102a39 58% 77%,
        #0b1c27 77%
      );
  }

  /* O nome vira um elemento gráfico: na vertical, apagado e cortado pelas bordas. */
  /* No celular ele preenche o painel acima do texto; no desktop desce até a borda de baixo. */
  .vertical-name {
    position: absolute;
    top: calc(var(--header-height) + 1.5rem);
    left: -0.1em;
    z-index: -1;
    display: flex;
    flex-direction: column;
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    font-family: ${(props) => props.theme.fontDisplay};
    font-weight: 800;
    font-size: 12rem;
    line-height: 0.86;
    text-transform: uppercase;
    color: rgba(234, 242, 245, 0.08);
    user-select: none;
    pointer-events: none;

    @media ${desktopQuery} {
      top: auto;
      bottom: -0.12em;
      font-size: clamp(7rem, 36vh, 24rem);
      color: rgba(234, 242, 245, 0.12);
    }
  }

  .inner {
    ${container}
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    min-height: 100svh;
    padding-top: calc(var(--header-height) + 2rem);
    padding-bottom: clamp(2.5rem, 9vh, 5.5rem);

    @media ${desktopQuery} {
      padding-left: max(var(--gutter), clamp(16rem, 30vw, 34rem));
    }
  }

  /* O texto começa ao lado da parte de baixo da foto: a primeira linha do título
     termina perto do pé da foto, e a segunda passa por cima dela, como camadas.
     O tamanho do título fica aqui para o em do recuo de cima acompanhar a letra. */
  .stage {
    position: relative;
    font-family: ${(props) => props.theme.fontDisplay};
    font-size: clamp(2rem, 4.4vw, 5.5rem);
    padding-top: max(0rem, calc(var(--photo) * 1.18 - var(--eyebrow) - 1.5em));
    padding-left: var(--shift);
  }

  .photo {
    position: absolute;
    top: 0;
    left: 0;
    width: var(--photo);
    height: auto;
    aspect-ratio: 696 / 823;
    object-fit: cover;
    border-radius: 1rem;
    box-shadow: 0 1.5rem 3rem rgba(0, 0, 0, 0.35);
  }

  .text {
    position: relative;
    max-width: 14em;
    line-height: 1.02;
  }

  h1 {
    display: inline;
    font-size: inherit;
    font-weight: 800;
    line-height: 1.02;
    letter-spacing: 0.01em;
    text-transform: uppercase;
    text-shadow: 0 0.04em 0.4em rgba(8, 18, 25, 0.55);
  }

  /* Nome e cargo pequenos, ao lado da foto. */
  .eyebrow {
    display: block;
    margin: 0 0 0.875rem var(--indent);
    font-family: ${(props) => props.theme.fontBody};
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1.4;
    letter-spacing: 0.05em;
    color: ${(props) => props.theme.muted};
    text-shadow: none;

    @media ${desktopQuery} {
      font-size: clamp(0.8125rem, 0.76rem + 0.2vw, 1rem);
      letter-spacing: 0.08em;
    }
  }

  /* Só a primeira linha do título começa depois da foto. */
  .statement::before {
    content: '';
    display: inline-block;
    width: var(--indent);
  }

  .key {
    color: ${(props) => props.theme.accent};
  }

  .scroll {
    display: inline-flex;
    vertical-align: -0.15em;
    margin-left: 0.25em;
    padding: 0.1em;
    color: ${(props) => props.theme.text};
    transition: color 0.2s ease, transform 0.2s ease;

    svg {
      width: 1em;
      height: 1em;
    }

    &:hover {
      color: ${(props) => props.theme.accent};
      transform: translateY(0.1em);
    }
  }

  .extras {
    display: grid;
    justify-items: start;
    gap: 1.25rem;
    margin-top: clamp(2rem, 5vh, 3rem);
    padding-left: var(--shift);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem 1.5rem;
  }

  .primary {
    ${primaryButton}
  }

  .actions ul {
    margin-left: -0.625rem;
  }
`
