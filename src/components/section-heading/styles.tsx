import styled from 'styled-components';
import { mb } from 'styled-components-spacing';
import { Heading } from '../heading/Heading';
import { Paragraph } from '../paragraph/Paragraph';

export const Container = styled.header`
  ${mb(6)};
`;

export const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ theme }) => theme.fontSizes.xsmall};
  font-weight: ${({ theme }) => theme.fontWeights[7]};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.brandPrimary};
  ${mb(3)};

  &::after {
    content: '';
    width: 2.5rem;
    height: 1px;
    background-color: currentColor;
  }
`;

export const StyledHeading = styled(Heading)`
  && {
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    letter-spacing: -0.015em;
    line-height: 1.2;
  }
  ${mb(3)};
`;

export const Description = styled(Paragraph)`
  && {
    ${mb(0)};
    opacity: 0.85;
  }
`;
