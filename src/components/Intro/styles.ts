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

const textLink = css`
  padding: 0.75rem 0;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: ${(props) => props.theme.accent};
  text-decoration-thickness: 2px;
  text-underline-offset: 0.3em;

  &:hover {
    color: ${(props) => props.theme.accent};
  }
`

// Pontos da linha guia: uma máscara de bolinhas sobre a cor (ou o degradê) de fundo.
const dots = `radial-gradient(circle, #000 0.1rem, transparent 0.125rem) 0 50% / 0.625rem 100% repeat-x`

// Índice: nome e cargo em cima, o texto curto ao lado e o sumário na largura toda, como o de um livro.
export const IndexIntro = styled.section`
  ${container}
  display: grid;
  gap: 2.5rem;
  padding-top: calc(var(--header-height) + 3rem);

  @media ${desktopQuery} {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: clamp(2.5rem, 5vw, 4.5rem);
    row-gap: clamp(2.5rem, 7vh, 4.5rem);
    align-items: end;
    padding-top: calc(var(--header-height) + clamp(3rem, 11vh, 7.5rem));

    .index {
      grid-column: 1 / -1;
    }
  }

  h1 {
    font-family: ${(props) => props.theme.fontDisplay};
    font-weight: 800;
    font-size: clamp(3rem, 5vw, 5.25rem);
    line-height: 0.9;
  }

  .role {
    margin-top: 0.75rem;
    font-size: clamp(1.125rem, 0.95rem + 0.4vw, 1.375rem);
    color: ${(props) => props.theme.muted};
  }

  ol {
    list-style: none;
    border-top: 1px solid ${(props) => props.theme.line};
  }

  .index a {
    display: flex;
    align-items: baseline;
    padding: 0.625rem 0 0.5rem;
    border-bottom: 1px solid ${(props) => props.theme.line};
    font-family: ${(props) => props.theme.fontDisplay};
    font-weight: 800;
    font-size: clamp(2.25rem, 4.2vw, 5rem);
    line-height: 1;
    color: ${(props) => props.theme.text};
    transition: color 0.2s ease;
  }

  .leader {
    flex: 1;
    min-width: 1.5rem;
    height: 0.375rem;
    margin-inline: 0.75rem;
    background: var(--leader, ${(props) => props.theme.dim});
    -webkit-mask: ${dots};
    mask: ${dots};
    opacity: 0.55;
    transition: opacity 0.2s ease;
  }

  .count {
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: ${(props) => props.theme.muted};
    transition: color 0.2s ease;
  }

  .unit {
    margin-left: 0.5rem;
    font-family: ${(props) => props.theme.fontBody};
    font-size: 0.9375rem;
    font-weight: 500;
    color: ${(props) => props.theme.muted};
  }

  .index a:hover,
  .index a:focus-visible {
    color: ${(props) => props.theme.accent};

    .leader {
      opacity: 1;
    }

    .count {
      color: ${(props) => props.theme.text};
    }
  }

  .index a:focus-visible {
    outline-offset: 0.25rem;
  }

  .aside p {
    max-width: 42ch;
    color: ${(props) => props.theme.muted};
  }

  .cta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem 1.5rem;
    margin-top: 1.5rem;
  }

  .primary {
    ${primaryButton}
  }

  .cta ul {
    margin-left: -0.625rem;
  }
`

// Camadas: painel de textura no fundo, nome na vertical cortado pela borda e a foto num card por cima.
export const LayersIntro = styled.section`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: 100svh;

  /* Foto, deslocamento do texto em relação a ela e recuo da primeira linha. */
  --photo: 7.5rem;
  --shift: 0rem;
  --drop: calc(var(--photo) * 0.8);
  --indent: calc(var(--photo) + 0.75rem);

  @media ${desktopQuery} {
    --photo: clamp(9rem, 15vw, 16rem);
    --shift: calc(var(--photo) * 0.68);
    --drop: calc(var(--photo) * 0.73);
    --indent: calc(var(--photo) * 0.32 + 0.75rem);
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

  /* O texto começa sobre o canto de baixo da foto, como camadas. */
  .stage {
    position: relative;
    padding-top: var(--drop);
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

  /* A primeira linha começa depois da foto; as seguintes passam por cima da parte de baixo dela. */
  .text {
    position: relative;
    max-width: 17em;
    line-height: 1.02;
    font-family: ${(props) => props.theme.fontDisplay};
    font-size: clamp(1.75rem, 3.3vw, 4rem);
    text-indent: var(--indent);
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
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 1.5rem;
    margin-top: 2rem;
    padding-left: var(--shift);
  }

  .secondary {
    ${textLink}
  }

  .extras ul {
    margin-left: -0.625rem;
  }
`
