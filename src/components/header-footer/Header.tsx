import React, { useContext } from 'react';
import GreyLogo from '../../images/logo-grey.svg';
import WhiteLogo from '../../images/logo-white.svg';
import {
  HeaderWrapper,
  HeaderSurface,
  HeaderContent,
  LogoWrapper,
  LogoLink,
  Nav,
  NavItem,
  NavMenuWrapper,
  ThemeToggleSwitchWrapper,
  HomeTextNavItem,
  HomeIconNavItem,
} from './styles';
import { navItems } from './navItems';
import { ThemeToggleSwitch } from '../theme-toggle-switch/ThemeToggleSwitch';
import { Link } from '../link/Link';
import { Icon } from '../icon/Icon';
import { useSiteMetadata } from 'hooks';
import { GlobalStateContext } from 'contexts/GlobalContextProvider';

export const Header = (): JSX.Element => {
  const { title } = useSiteMetadata();
  const [{ url: homePageUrl }, ...navItemsWithoutHomePageLink] = navItems;
  const { theme } = useContext(GlobalStateContext);
  return (
    <HeaderWrapper>
      <HeaderSurface>
        <HeaderContent>
          <LogoWrapper>
            <LogoLink to="/">
              {theme === 'lightTheme' ? <GreyLogo /> : <WhiteLogo />}
              <span>{title}</span>
            </LogoLink>
          </LogoWrapper>

          <ThemeToggleSwitchWrapper>
            <ThemeToggleSwitch />
          </ThemeToggleSwitchWrapper>

          <NavMenuWrapper>
            <Nav>
              <HomeIconNavItem>
                <Link
                  to={homePageUrl}
                  activeClassName="activeNavItem"
                  aria-label="Home"
                >
                  <Icon iconName="Home" />
                </Link>
              </HomeIconNavItem>

              <HomeTextNavItem>
                <Link to="/" activeClassName="activeNavItem">
                  Home
                </Link>
              </HomeTextNavItem>

              {navItemsWithoutHomePageLink.map(({ title, url }) => (
                <NavItem key={url}>
                  <Link to={url} activeClassName="activeNavItem">
                    {title}
                  </Link>
                </NavItem>
              ))}
            </Nav>
          </NavMenuWrapper>
        </HeaderContent>
      </HeaderSurface>
    </HeaderWrapper>
  );
};
