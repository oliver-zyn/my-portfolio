import { styled } from 'styled-components'
import { desktopQuery } from '../../styles/breakpoints'
import { primaryButton } from '../../styles/buttons'
import { container } from '../../styles/layout'

// Sem borda: o painel some aos poucos antes do fim da abertura.
const panelFade = 'linear-gradient(to bottom, #000 45%, transparent 95%)'

// Painel de textura no fundo, nome na vertical cortado pela borda e a foto num card encostada no texto.
export const IntroContainer = styled.section`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: 100svh;

  /*
    Foto e encaixe do texto nela (só no desktop): a foto sai para a esquerda da coluna
    de texto (--shift); a primeira linha do título começa depois dela (--indent); e o
    título desce até a primeira linha ficar ao lado do pé da foto (--drop, em em do
    título), para as linhas seguintes passarem por baixo dela.
  */
  --photo: 7rem;
  --shift: 0rem;
  --indent: 0rem;
  --drop: 0rem;

  @media ${desktopQuery} {
    --photo: clamp(9rem, 15vw, 16rem);
    --shift: calc(var(--photo) * 0.68);
    --indent: calc(var(--photo) - var(--shift) + 0.75rem);
    --drop: max(0rem, calc(var(--photo) * 1.18 - 1.5em));

    /*
      Posição do bloco: --name-edge é onde termina o nome na vertical (duas linhas de
      0,86em, menos o 0,1em que passa da borda esquerda); --edge é a margem direita do
      site, a mesma do cabeçalho; --text é a largura da coluna de texto.
    */
    --name-size: clamp(7rem, 36vh, 24rem);
    --name-edge: calc(var(--name-size) * 1.62);
    --edge: max(var(--gutter), calc((100% - var(--content-max)) / 2));
    --text: min(37vw, 40rem);
  }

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
      font-size: var(--name-size);
      color: rgba(234, 242, 245, 0.12);
    }
  }

  /*
    No desktop, o bloco (foto + texto) fica no centro do espaço entre o nome na vertical
    e a margem direita: a área começa depois do nome mais a parte da foto que sai para a
    esquerda, e a coluna de texto fica no meio dela. Se faltar espaço (tela estreita e
    alta), o bloco avança sobre o nome, que é só fundo. No celular, a foto vai em cima.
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
      max-width: none;
      grid-template-columns: minmax(0, var(--text));
      justify-content: center;
      padding-left: clamp(
        calc(var(--gutter) + var(--shift)),
        calc(var(--name-edge) + var(--shift)),
        calc(100% - var(--edge) - var(--text))
      );
      padding-right: var(--edge);
    }
  }

  .photo {
    width: var(--photo);
    height: auto;
    aspect-ratio: 696 / 823;
    margin-bottom: 1.5rem;
    object-fit: cover;
    border-radius: 1rem;
    box-shadow: 0 1.5rem 3rem rgba(0, 0, 0, 0.35);

    @media ${desktopQuery} {
      position: absolute;
      top: 0;
      left: calc(var(--shift) * -1);
      margin-bottom: 0;
    }
  }

  /*
    O tamanho do título acompanha a largura da coluna, para quebrar igual em qualquer tela.
    O piso em rem faz o título crescer junto quando a pessoa aumenta o texto do navegador.
  */
  .content {
    position: relative;
    container-type: inline-size;
  }

  /* Por cima da foto: o texto passa pela parte de baixo dela. */
  .statement {
    position: relative;
    padding-top: var(--drop);
    font-family: ${(props) => props.theme.fontDisplay};
    font-size: max(1.75rem, 9.5cqi);
    font-weight: 800;
    line-height: 1.02;
    letter-spacing: 0.01em;
    text-transform: uppercase;
    text-shadow: 0 0.04em 0.4em rgba(8, 18, 25, 0.55);
  }

  h1 {
    display: inline;
    font: inherit;
  }

  /* Só a primeira linha do título começa depois da foto. */
  h1::before {
    content: '';
    display: inline-block;
    width: var(--indent);
  }

  .key {
    color: ${(props) => props.theme.accent};
  }

  .end {
    white-space: nowrap;
  }

  .scroll {
    display: inline-flex;
    vertical-align: -0.15em;
    margin-left: 0.25em;
    padding: 0.1em;
    color: ${(props) => props.theme.text};
    text-transform: none;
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
