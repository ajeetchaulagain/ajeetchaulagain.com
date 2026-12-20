import { StyledGatsbyImage } from '../gatsby-image/StyledGatsbyImage';
import styled from 'styled-components';
import { p, mb, mt, mr, ml } from 'styled-components-spacing';
import breakpoint from 'styled-components-breakpoint';
import { Heading } from '../heading/Heading';

export const StyledHeading = styled(Heading)`
  ${mb(2)};
`;

export const ArrowWrapper = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.colors.cardBorder};
  color: ${({ theme }) => theme.colors.brandPrimary};
  align-self: center;
  ${ml(4)};
  transition:
    transform ${({ theme }) => theme.transitions.base},
    background-color ${({ theme }) => theme.transitions.base},
    color ${({ theme }) => theme.transitions.base};
  ${breakpoint('xs', 'md')`
    display: none;
  `}
`;

export const Container = styled.div`
  background-color: ${({ theme }) => theme.colors.tertiaryBackground};
  border: 1px solid ${({ theme }) => theme.colors.cardBorder};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  ${p(5)};
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  transition:
    transform ${({ theme }) => theme.transitions.base},
    box-shadow ${({ theme }) => theme.transitions.base},
    border-color ${({ theme }) => theme.transitions.base};
  &:hover {
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadows.cardHover};
    border-color: ${({ theme }) => theme.colors.brandPrimary};
    ${StyledHeading} {
      text-decoration: underline;
      text-underline-offset: 0.2em;
    }
    ${ArrowWrapper} {
      transform: translateX(4px) rotate(-45deg);
      background-color: ${({ theme }) => theme.colors.brandPrimary};
      color: ${({ theme }) => theme.colors.primaryBackground};
    }
  }
  ${breakpoint('xs', 'lg')`
    ${p(4)}
  `}
`;

export const ImageWrapper = styled.div`
  ${StyledGatsbyImage} {
    max-width: 50px;
    border-radius: 100%;
  }
  ${mr(5)};
  ${mt(1)};
  ${breakpoint('xs', 'lg')`
      ${mr(4)};
  `}
`;
export const TextContentWrapper = styled.div`
  width: 100%;
`;

export const DateAndTimeComponent = styled.span`
  text-transform: uppercase;
  font-size: ${({ theme }) => theme.fontSizes.xmall};
  color: ${({ theme }) => theme.colors.brandPrimary};
  font-family: ${({ theme }) => theme.fonts.body};
  font-weight: ${({ theme }) => theme.fontWeights[5]};
  display: inline-block;
  ${mb(0)};
`;

export const TagsWrapper = styled.div`
  ${mt(3)};
  span:not(:last-child) {
    ${mr(2)};
  }
  span {
    ${mb(2)};
  }
`;
