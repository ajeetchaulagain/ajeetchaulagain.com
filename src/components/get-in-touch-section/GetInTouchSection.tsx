import React from 'react';
import { Paragraph } from '../paragraph/Paragraph';
import { socialMediaLinks } from '../social-media-icons/socialMediaLinks';
import { Container, SocialLinksList, SocialLinkItem } from './styles';
import { SectionHeading } from '../section-heading/SectionHeading';
import { ButtonLink } from '../button-link';

export const GetInTouchSection = () => {
  return (
    <Container>
      <SectionHeading
        eyebrow="Say hello"
        title="Get in touch"
        description="Follow along for updates, what I’m building, and new posts, or just say hello — I’m always open to a good conversation about software."
      />

      <SocialLinksList>
        {socialMediaLinks.map(({ url, ariaLabel, IconComponent }) => (
          <li key={url as string}>
            <SocialLinkItem to={url as string}>
              <IconComponent />
              {ariaLabel as string}
            </SocialLinkItem>
          </li>
        ))}
      </SocialLinksList>

      <Paragraph>Want new articles straight to your inbox?</Paragraph>
      <ButtonLink
        to="/newsletter"
        text="Subscribe to my newsletter →"
        variant="text"
        color="primary"
        size="large"
      />
    </Container>
  );
};
