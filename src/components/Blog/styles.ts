import { styled } from 'styled-components'

export const BlogContainer = styled.section`
  padding: 2rem 0 6rem;

  .posts,
  .skeleton {
    list-style: none;
    border-bottom: 1px solid ${(props) => props.theme.line};
  }

  .posts li {
    border-top: 1px solid ${(props) => props.theme.line};
  }

  .posts a {
    display: grid;
    gap: 0.375rem;
    padding: 1.25rem 0;
  }

  .meta {
    font-size: 0.875rem;
    color: ${(props) => props.theme.muted};
  }

  .title {
    font-size: 1.25rem;
    font-weight: 600;
    line-height: 1.3;
    transition: color 0.2s ease;
  }

  .posts a:hover .title {
    color: ${(props) => props.theme.accent};
  }

  .excerpt {
    max-width: 70ch;
    color: ${(props) => props.theme.muted};
  }

  .skeleton li {
    height: 7.25rem;
    border-top: 1px solid ${(props) => props.theme.line};
    background: linear-gradient(
        ${(props) => props.theme.surface},
        ${(props) => props.theme.surface}
      )
      0 1.25rem / 60% 1.25rem no-repeat;
    animation: pulse 1.6s ease-in-out infinite;
  }

  @keyframes pulse {
    50% {
      opacity: 0.5;
    }
  }

  .message {
    max-width: 60ch;
    color: ${(props) => props.theme.muted};
  }

  .message-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 1.5rem;
    margin-top: 1rem;
  }

  .message-actions button,
  .message-actions a,
  .all-posts {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.25rem 0;
    font-weight: 600;
    color: ${(props) => props.theme.text};
    text-decoration: underline;
    text-decoration-color: ${(props) => props.theme.accent};
    text-decoration-thickness: 2px;
    text-underline-offset: 0.3em;

    &:hover {
      color: ${(props) => props.theme.accent};
    }
  }

  .all-posts {
    margin-top: 1.5rem;
  }
`
