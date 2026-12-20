import styled from 'styled-components';
import breakpoint from 'styled-components-breakpoint';
import { mb, p } from 'styled-components-spacing';

export const Grid = styled.ul`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  ${breakpoint('md')`
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  `}
`;

export const Card = styled.li`
  ${p(5)};
  background-color: ${({ theme }) => theme.colors.tertiaryBackground};
  border: 1px solid ${({ theme }) => theme.colors.cardBorder};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  transition: border-color ${({ theme }) => theme.transitions.base};

  &:hover {
    border-color: ${({ theme }) => theme.colors.brandPrimary};
  }
`;

export const GroupTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.secondaryHeading};
  font-size: ${({ theme }) => theme.fontSizes.medium};
  font-weight: ${({ theme }) => theme.fontWeights[6]};
  color: ${({ theme }) => theme.colors.primaryText};
  ${mb(4)};
`;

export const Chips = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const Chip = styled.li`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ theme }) => theme.fontSizes.xsmall};
  padding: 0.3rem 0.8rem;
  border-radius: ${({ theme }) => theme.borderRadius.round};
  background-color: ${({ theme }) => theme.colors.quaternaryBackground};
  color: ${({ theme }) => theme.colors.primaryText};
`;
