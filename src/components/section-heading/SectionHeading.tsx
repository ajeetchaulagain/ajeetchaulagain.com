import React from 'react';
import { Container, Eyebrow, StyledHeading, Description } from './styles';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  level?: 'h1' | 'h2';
};

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  level = 'h2',
}: SectionHeadingProps) => {
  return (
    <Container>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <StyledHeading level={level} type="serif">
        {title}
      </StyledHeading>
      {description && <Description>{description}</Description>}
    </Container>
  );
};
