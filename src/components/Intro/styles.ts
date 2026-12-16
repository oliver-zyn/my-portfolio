import { styled } from 'styled-components'
import { desktopQuery } from '../../styles/breakpoints'
import { primaryButton } from '../../styles/buttons'
import { container, splitColumns } from '../../styles/layout'
import { label } from '../../styles/typography'

// Sem borda: o painel some aos poucos antes do fim da abertura.
const panelFade = 'linear-gradient(to bottom, #000 45%, transparent 95%)'

// Painel de textura no fundo, nome na vertical cortado pela borda e a foto num card ao lado do texto.
export const IntroContainer = styled.section`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: 100svh;

  /* Textura de planta técnica: grade fina e planos inclinados em tons de azul-petróleo. */
  .panel {
    position: absolute;
    inset: calc(var(--header-height) + 4vh) 0 0 0;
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
    -webkit-mask-image: ${panelFade};
    mask-image: ${panelFade};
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

  /*
    Mesma grade dos Projetos: no desktop, o texto começa na coluna da prévia e a foto fica
    na coluna larga, encostada nele. No celular, a foto vai em cima do texto.
    O respiro de baixo é o mesmo das seções.
  */
  .inner {
    ${container}
    display: grid;
    align-content: end;
    gap: 1.5rem;
    min-height: 100svh;
    padding-top: calc(var(--header-height) + 2rem);
    padding-bottom: var(--section-space);

    @media ${desktopQuery} {
      ${splitColumns}
      align-items: start;
    }
  }

  .photo {
    width: 7rem;
    height: auto;
    aspect-ratio: 696 / 823;
    object-fit: cover;
    border-radius: 1rem;
    box-shadow: 0 1.5rem 3rem rgba(0, 0, 0, 0.35);

    @media ${desktopQuery} {
      justify-self: end;
      width: clamp(9rem, 15vw, 16rem);
    }
  }

  /*
    O tamanho do título acompanha a largura da coluna, para quebrar igual em qualquer tela.
    O piso em rem faz o título crescer junto quando a pessoa aumenta o texto do navegador.
  */
  .content {
    container-type: inline-size;
  }

  .statement {
    font-family: ${(props) => props.theme.fontDisplay};
    font-size: max(1.75rem, 9.5cqi);
    line-height: 1.02;
  }

  h1 {
    display: inline;
    font-size: inherit;
    font-weight: 800;
    line-height: inherit;
    letter-spacing: 0.01em;
    text-transform: uppercase;
  }

  /* Nome e cargo pequenos, acima do título, no estilo dos rótulos. */
  .eyebrow {
    ${label}
    display: block;
    margin-bottom: 1rem;
    color: ${(props) => props.theme.muted};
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

  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem 1.5rem;
    margin-top: 2rem;
  }

  .primary {
    ${primaryButton}
  }

  .actions ul {
    margin-left: -0.625rem;
  }
`
