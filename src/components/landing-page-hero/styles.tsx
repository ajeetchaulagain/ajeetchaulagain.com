import styled, { css, keyframes } from 'styled-components';
import { mb, px, pt, pb, mt } from 'styled-components-spacing';
import breakpoint from 'styled-components-breakpoint';
import { Heading } from '../heading/Heading';
import { Paragraph } from '../paragraph/Paragraph';
import { StyledGatsbyImage } from '../gatsby-image/StyledGatsbyImage';
import { ButtonLink } from '../button-link/ButtonLink';

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: none;
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
`;

// Subtle dot grid that fades out towards the bottom of the hero.
// Shared by the landing hero and the blank hero on inner pages.
export const heroPattern = css`
  position: relative;
  isolation: isolate;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background-image: radial-gradient(
      color-mix(
          in srgb,
          ${({ theme }) => theme.colors.primaryText} 14%,
          transparent
        )
        1px,
      transparent 1px
    );
    background-size: 22px 22px;
    -webkit-mask-image: linear-gradient(to bottom, #000 30%, transparent);
    mask-image: linear-gradient(to bottom, #000 30%, transparent);
  }
`;

export const Container = styled.section`
  width: 100%;
`;

export const GradientOverlay = styled.div`
  background: ${({ theme }) => theme.colors.heroBackground};
`;

export const PatternOverlay = styled(GradientOverlay)`
  ${heroPattern};
`;

export const ContentWrapper = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  ${pt(8)};
  ${pb(9)};
  ${px(4)};
  ${breakpoint('lg')`
     flex-direction: row-reverse;
     justify-content: space-between;
     align-items: center;
     gap: 3rem;
     margin: 0 auto;
     padding-top: 5rem;
  `};

  ${breakpoint('xl')`
    padding-bottom: 11rem;
  `};

  ${breakpoint('xxl')`
    width: 70rem;
  `};
`;

export const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.4rem 0.9rem;
  border-radius: ${({ theme }) => theme.borderRadius.round};
  border: 1px solid
    color-mix(
      in srgb,
      ${({ theme }) => theme.colors.primaryText} 18%,
      transparent
    );
  background: color-mix(
    in srgb,
    ${({ theme }) => theme.colors.primaryBackground} 55%,
    transparent
  );
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ theme }) => theme.fontSizes.xsmall};
  font-weight: ${({ theme }) => theme.fontWeights[6]};
  color: ${({ theme }) => theme.colors.primaryText};
  ${mb(5)};
`;

export const PulseDot = styled.span`
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.brandPrimary};
  animation: ${pulse} 2.4s ease-in-out infinite;
`;

export const StyledHeading = styled(Heading)`
  && {
    color: ${({ theme }) => theme.colors.primaryText};
    font-size: clamp(2.2rem, 6vw, 3.9rem);
    line-height: 1.12;
    letter-spacing: -0.02em;
  }
  ${mb(5)};
`;

export const Highlight = styled.span`
  background-image: linear-gradient(
    transparent 62%,
    color-mix(
        in srgb,
        ${({ theme }) => theme.colors.brandPrimary} 40%,
        transparent
      )
      62%
  );
  padding: 0 0.1em;
`;

export const StyledParagraph = styled(Paragraph)`
  && {
    color: ${({ theme }) => theme.colors.primaryText};
    max-width: 36rem;
    ${breakpoint('xs', 'lg')`
      margin-left: auto;
      margin-right: auto;
    `};
  }
`;

export const ActionsWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  ${breakpoint('xs', 'lg')`
    justify-content: center;
  `};
`;

// Outlined button tuned for contrast on the hero background
export const SecondaryButtonLink = styled(ButtonLink)`
  && {
    color: ${({ theme }) => theme.colors.primaryText};
    border-color: ${({ theme }) => theme.colors.primaryText};
    &:hover {
      background-color: ${({ theme }) => theme.colors.primaryText};
      color: ${({ theme }) => theme.colors.primaryBackground};
    }
  }
`;

export const AboutImageWrapper = styled.div`
  position: relative;
  flex-shrink: 0;
  width: 12rem;
  animation: ${fadeUp} 0.9s 0.15s cubic-bezier(0.2, 0.7, 0.2, 1) both;

  ${breakpoint('lg')`
    width: 17rem;
  `};

  &::before {
    content: '';
    position: absolute;
    inset: -0.9rem;
    border-radius: 50%;
    border: 1px dashed
      color-mix(
        in srgb,
        ${({ theme }) => theme.colors.primaryText} 35%,
        transparent
      );
  }

  ${StyledGatsbyImage} {
    border-radius: 50%;
    border: 4px solid ${({ theme }) => theme.colors.primaryBackground};
    box-shadow: ${({ theme }) => theme.shadows.raised};
    & > picture > img {
      border-radius: 50%;
    }
  }
`;

export const AboutContentWrapper = styled.div`
  text-align: center;
  animation: ${fadeUp} 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both;

  ${breakpoint('xs', 'lg')`
    ${mt(7)}
  `}
  ${breakpoint('lg')`
    flex: 1;
    text-align: left;
  `};
`;

export const SocialMediaLinksWrapper = styled.div`
  ${mt(6)}
`;
