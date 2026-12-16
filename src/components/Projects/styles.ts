import { styled } from 'styled-components'
import { desktopQuery } from '../../styles/breakpoints'
import { container, sectionSpacing } from '../../styles/layout'

export const ProjectsSection = styled.section<{ $compactTop: boolean }>`
  ${container}
  ${sectionSpacing}

  /* Com a abertura compacta, o título da seção fica menor, numa linha com a descrição. */
  ${(props) =>
    props.$compactTop &&
    `
      padding-top: clamp(2.5rem, 6vh, 4rem);

      > header {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0.25rem 1.5rem;
        margin-bottom: 1.5rem;
      }

      > header h2 {
        font-size: clamp(2rem, 3vw, 3rem);
      }

      > header p {
        max-width: none;
        margin-top: 0;
      }
    `}
`

export const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);

  @media ${desktopQuery} {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: clamp(2.5rem, 5vw, 4.5rem);
    align-items: start;
  }
`

export const ProjectList = styled.ul`
  list-style: none;
  border-bottom: 1px solid ${(props) => props.theme.line};
`

export const Row = styled.li`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    'name'
    'meta'
    'details';
  padding: 1rem 0;
  border-top: 1px solid ${(props) => props.theme.line};

  .name-heading {
    grid-area: name;
    font: inherit;
  }

  .name-heading button {
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    text-align: left;
    color: ${(props) => props.theme.dim};
    transition: color 0.2s ease;
  }

  .name {
    font-family: ${(props) => props.theme.fontDisplay};
    font-weight: 800;
    font-size: clamp(2.75rem, 11vw, 3.5rem);
    line-height: 0.95;
  }

  .caret {
    flex-shrink: 0;
    transition: transform 0.3s ease;
  }

  &[data-active='true'] .name-heading button {
    color: var(--project-color);
  }

  &[data-active='true'] .caret {
    transform: rotate(180deg);
  }

  .meta {
    grid-area: meta;
    margin-top: 0.375rem;
    font-size: 0.875rem;
    color: ${(props) => props.theme.muted};
  }

  /* Celular: os detalhes abrem embaixo do nome, como um acordeão. */
  .details {
    grid-area: details;
    display: grid;
    grid-template-rows: 0fr;
    visibility: hidden;
    transition: grid-template-rows 0.3s ease, visibility 0s linear 0.3s;
  }

  &[data-active='true'] .details {
    grid-template-rows: 1fr;
    visibility: visible;
    transition: grid-template-rows 0.3s ease, visibility 0s linear 0s;
  }

  .details-inner {
    min-height: 0;
    overflow: hidden;
  }

  .shot {
    margin-top: 1.25rem;
    aspect-ratio: 4 / 3;
    padding: 1rem;
    background: var(--project-color);

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.35));
    }
  }

  .description {
    margin-top: 1rem;
    max-width: 60ch;
  }

  .stack {
    margin-top: 0.5rem;
    font-size: 0.875rem;
    color: ${(props) => props.theme.muted};
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.5rem;
    margin-top: 1rem;
    padding-bottom: 0.5rem;
    list-style: none;
  }

  .links a {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.25rem 0;
    font-weight: 600;
    color: ${(props) => props.theme.text};
    text-decoration: underline;
    text-decoration-color: var(--project-color);
    text-decoration-thickness: 2px;
    text-underline-offset: 0.3em;

    &:hover {
      color: var(--project-color);
    }
  }

  /* Desktop: o nome ocupa a linha; categoria e links ficam à direita, sem mudar a altura. */
  @media ${desktopQuery} {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      'name meta'
      'name details';
    column-gap: 1.5rem;
    padding: 0.875rem 0;

    .name {
      font-size: clamp(3rem, 4.6vw, 6rem);
    }

    .caret {
      display: none;
    }

    .meta {
      align-self: end;
      margin-top: 0;
      text-align: right;
    }

    .details,
    &[data-active='true'] .details {
      display: block;
      align-self: start;
      transition: opacity 0.2s ease;
    }

    .details {
      opacity: 0;
    }

    &[data-active='true'] .details {
      opacity: 1;
    }

    .details-inner {
      overflow: visible;
    }

    /* A prévia ao lado mostra o print, a descrição e a stack. */
    .shot {
      display: none;
    }

    .description,
    .stack {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
    }

    .links {
      justify-content: flex-end;
      margin-top: 0.25rem;
      padding-bottom: 0;
    }
  }
`

export const Preview = styled.div`
  display: none;

  @media ${desktopQuery} {
    display: block;
    position: sticky;
    top: calc(var(--header-height) + 2rem);
  }

  .frame {
    position: relative;
    aspect-ratio: 4 / 3;
    background: var(--project-color);
    transition: background-color 0.4s ease;
  }

  .frame img {
    position: absolute;
    inset: 1.75rem;
    width: calc(100% - 3.5rem);
    height: calc(100% - 3.5rem);
    object-fit: contain;
    opacity: 0;
    transition: opacity 0.35s ease;
    filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.35));
  }

  .frame img[data-active='true'] {
    opacity: 1;
  }

  .description {
    margin-top: 1.25rem;
    max-width: 52ch;
  }

  .stack {
    margin-top: 0.5rem;
    font-size: 0.875rem;
    color: ${(props) => props.theme.muted};
  }
`
