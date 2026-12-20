import styled, { DefaultTheme } from 'styled-components';
import { ml, mb, px, py, pt, pb, mr, p } from 'styled-components-spacing';
import breakpoint from 'styled-components-breakpoint';
import { Paragraph } from '../paragraph/Paragraph';
import { Link } from '../link/Link';
import { SocialMediaList } from '../social-media-icons/styles';

export const HeaderWrapper = styled.header`
  font-family: ${({ theme }) => theme.fonts.secondaryHeading};
  width: 100%;
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const HeaderSurface = styled.div`
  background-color: color-mix(
    in srgb,
    ${({ theme }) => theme.colors.heroBackground} 82%,
    transparent
  );
  -webkit-backdrop-filter: saturate(160%) blur(14px);
  backdrop-filter: saturate(160%) blur(14px);
  border-bottom: 1px solid
    color-mix(
      in srgb,
      ${({ theme }) => theme.colors.primaryText} 10%,
      transparent
    );
`;

export const HeaderContent = styled.div`
  display: flex;
  align-items: center;
  flex-direction: row;
  justify-content: space-between;
  ${px(4)};
  ${py(4)};

  ${breakpoint('xs', 'xsm')`
      flex-direction: column;
  `};

  ${breakpoint('xsm', 'lg')`
      flex-direction: row-reverse;
  `};

  ${breakpoint('lg')`
     flex-direction:row;
     justify-content:space-between;
     margin:0 auto;
  `};

  ${breakpoint('xl')`
    width: 62rem;
     ${p(4)};
  `};

  ${breakpoint('xxl')`
    width: 70rem;
  `};
`;

export const LogoWrapper = styled.div`
  ${breakpoint('xs', 'lg')`
    display:none;
  `};

  svg {
    width: 1.5rem;
  }
  span {
    font-size: ${({ theme }) => theme.fontSizes.xmedium};
    font-weight: ${({ theme }) => theme.fontWeights[4]};
    color: ${({ theme }) =>
      theme.name === 'lightTheme'
        ? theme.colors.secondaryText
        : theme.colors.primaryText};
    ${ml(3)};
    ${breakpoint('xs', 'lg')`
      font-size: ${({ theme }: { theme: DefaultTheme }) =>
        theme.fontSizes.small};
    `};
  }

  ${mb({ xs: 3, lg: 0 })}
`;

export const LogoLink = styled(Link)`
  display: flex;
  align-items: center;
  &:hover {
    color: ${({ theme }) => theme.colors.brandPrimary};
  }
`;

export const NavMenuWrapper = styled.nav`
  ${breakpoint('xs', 'sm')`
      ${mr(4)};
  `}
`;

export const NavItem = styled.li`
  font-size: ${({ theme }) => theme.fontSizes.xmedium};
  font-weight: ${({ theme }) => theme.fontWeights[4]};
  color: ${({ theme }) =>
    theme.name === 'lightTheme'
      ? theme.colors.secondaryText
      : theme.colors.primaryText};

  ${breakpoint('xs', 'xsm')`
      ${mb(3)};
  `}
  ${breakpoint('xs', 'lg')`
    font-size: ${({ theme }: { theme: DefaultTheme }) => theme.fontSizes.small};
  `};

  & > a {
    display: inline-block;
    padding: 0.35rem 0.85rem;
    border-radius: ${({ theme }) => theme.borderRadius.round};
    ${breakpoint('xs', 'lg')`
      padding: 0.3rem 0.55rem;
    `};
    transition:
      background-color ${({ theme }) => theme.transitions.fast},
      color ${({ theme }) => theme.transitions.fast};

    &:hover {
      background-color: color-mix(
        in srgb,
        ${({ theme }) => theme.colors.primaryText} 8%,
        transparent
      );
    }

    &.activeNavItem {
      background-color: ${({ theme }: { theme: DefaultTheme }) =>
        theme.colors.primaryText};
      color: ${({ theme }: { theme: DefaultTheme }) =>
        theme.colors.primaryBackground};
    }
  }
`;

export const HomeTextNavItem = styled(NavItem)`
  ${breakpoint('xs', 'lg')`
    && {
      display:none;
    }
  `};
`;

export const HomeIconNavItem = styled(NavItem)`
  ${breakpoint('lg')`
    && {
      display:none;
    }
  `};
`;

export const Nav = styled.ul`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  ${NavItem}:not(:first-child) {
    ${ml(1)};
  }
`;

export const ThemeToggleSwitchWrapper = styled.div`
  ${breakpoint('xs', 'xsm')`
     ${mb(4)};
  `};
`;

// Footer styles
export const FooterContainer = styled.footer`
  border-top: 1px solid
    color-mix(
      in srgb,
      ${({ theme }) => theme.colors.primaryText} 10%,
      transparent
    );
  font-size: ${({ theme }) => theme.fontSizes.medium};
  font-family: ${({ theme }) => theme.fonts.secondaryHeading};
  font-weight: ${({ theme }) => theme.fontWeights[5]};
  width: 100%;
`;

export const FooterContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin: 0 auto;
  ${pt(9)};
  ${pb(7)};
  ${px(4)};

  ${breakpoint('xl')`
    width: 62rem;
  `};

  ${breakpoint('xxl')`
    width: 70rem;
  `};
`;

export const FooterTagline = styled.p`
  font-family: ${({ theme }) => theme.fonts.primaryHeading};
  font-size: clamp(1.5rem, 3.5vw, 2.1rem);
  font-weight: ${({ theme }) => theme.fontWeights[7]};
  line-height: 1.25;
  letter-spacing: -0.01em;
  max-width: 34rem;
  color: ${({ theme }) => theme.colors.primaryText};
  ${mb(4)};
`;

export const FooterRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  ${pb(5)};
  border-bottom: 1px solid
    color-mix(
      in srgb,
      ${({ theme }) => theme.colors.primaryText} 10%,
      transparent
    );

  ${Nav} {
    gap: 0.25rem;
    justify-content: flex-start;

    ${NavItem} {
      &:not(:first-child) {
        margin-left: 0;
      }
    }
  }

  ${breakpoint('xs', 'md')`
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
  `}
`;

export const SocialMediaLinksWrapper = styled.div`
  ${breakpoint('xs', 'md')`
    ${SocialMediaList} {
      justify-content: flex-start;
    }
  `}
`;

export const StyledParagraph = styled(Paragraph)`
  && {
    color: ${({ theme }) =>
      theme.name === 'lightTheme'
        ? theme.colors.secondaryText
        : theme.colors.primaryText};
    font-size: ${({ theme }) => theme.fontSizes.small};
  }
`;
