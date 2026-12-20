import React from 'react';
import { useAuthorImage } from '../../hooks/useAuthorImage';
import { SocialMediaIcons } from '../social-media-icons/SocialMediaIcons';
import { ButtonLink } from '../button-link';
import {
  Container,
  PatternOverlay,
  ContentWrapper,
  AboutContentWrapper,
  Eyebrow,
  PulseDot,
  StyledHeading,
  Highlight,
  AboutImageWrapper,
  StyledParagraph,
  ActionsWrapper,
  SecondaryButtonLink,
  SocialMediaLinksWrapper,
} from './styles';
import { StyledGatsbyImage } from '../gatsby-image/StyledGatsbyImage';

export const LandingPageHero = (): JSX.Element => {
  const { gatsbyImageData } = useAuthorImage();

  return (
    <Container>
      <PatternOverlay>
        <ContentWrapper>
          <AboutImageWrapper>
            <StyledGatsbyImage
              image={gatsbyImageData}
              loading="eager"
              alt="Portrait of Ajeet Chaulagain"
            />
          </AboutImageWrapper>

          <AboutContentWrapper>
            <Eyebrow>
              <PulseDot aria-hidden="true" />
              Software Engineer · Fullstack
            </Eyebrow>

            <StyledHeading level="h1" type="serif">
              Hi, I&apos;m Ajeet. I build software that holds up in{' '}
              <Highlight>production</Highlight>.
            </StyledHeading>

            <StyledParagraph>
              I’m a Software Engineer with 5+ years of commercial experience
              building production systems across fullstack. I work mainly with
              TypeScript, React, Node.js, and AWS, and enjoy taking ownership of
              software from design through to production.
            </StyledParagraph>

            <ActionsWrapper>
              <ButtonLink
                to="/blog"
                text="Read the blog"
                variant="contained"
                color="primary"
                size="large"
                iconName="ArrowRight"
              />
              <SecondaryButtonLink
                to="/about"
                text="More about me"
                variant="outlined"
                color="primary"
                size="large"
              />
            </ActionsWrapper>

            <SocialMediaLinksWrapper>
              <SocialMediaIcons />
            </SocialMediaLinksWrapper>
          </AboutContentWrapper>
        </ContentWrapper>
      </PatternOverlay>
    </Container>
  );
};
