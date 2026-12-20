import { css } from 'styled-components';

export const BaseStyles = css`
  * {
    box-sizing: border-box;
  }

  .main {
    font-size: 1rem;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  a {
    text-decoration: none;
    color: inherit;
    -webkit-transition: all 0.1s ease-in-out;
    -o-transition: all 0.1s ease-in-out;
    transition: all 0.1s ease-in-out;
  }

  html {
    scroll-behavior: smooth;
  }

  /* Matches the hero/footer so the translucent header and overscroll blend in */
  body {
    background-color: ${({ theme }) => theme.colors.heroBackground};
  }

  ::selection {
    background-color: ${({ theme }) => theme.colors.brandPrimary};
    color: ${({ theme }) => theme.colors.primaryBackground};
  }

  a:focus-visible,
  button:focus-visible,
  input:focus-visible,
  textarea:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 3px;
    border-radius: ${({ theme }) => theme.borderRadius.base};
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  em {
    font-weight: 600;
    font-style: inherit;
  }

  /* Inline code */
  :not(pre) > code {
    background-color: ${({ theme }) =>
      theme.colors.quaternaryBackground} !important;
    border-radius: 2px;
    padding: 0em 0em !important;
  }

  /* Clear sticky header + mobile TOC bar when jumping to anchored headings */
  h2[id],
  h3[id] {
    scroll-margin-top: 7rem; /* mobile: ~4rem header + ~3rem TOC bar */

    @media (min-width: 1380px) {
      scroll-margin-top: 5rem; /* desktop: header only, no inline TOC */
    }
  }
`;
