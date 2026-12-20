import React from 'react';
import { StyledGatsbyImage } from '../gatsby-image/StyledGatsbyImage';
import { Tag } from '../tag/Tag';
import { Link } from '../link/Link';
import { BlogPostCardProps } from './PropTypes';
import {
  Container,
  StyledHeading,
  ImageWrapper,
  TextContentWrapper,
  DateAndTimeComponent,
  TagsWrapper,
  ArrowWrapper,
} from './styles';
import { Icon } from '../icon/Icon';

export const BlogPostCard = ({
  title,
  gatsbyImageProps,
  publishDate,
  timeToRead,
  tags,
  blogPostRelativeUrl,
  headingProps = {
    level: 'h2',
    size: 'small',
    type: 'serif',
  },
}: BlogPostCardProps) => {
  return (
    <Link to={blogPostRelativeUrl}>
      <Container>
        <ImageWrapper>
          {gatsbyImageProps && <StyledGatsbyImage {...gatsbyImageProps} />}
        </ImageWrapper>
        <TextContentWrapper>
          <StyledHeading {...headingProps}>{title}</StyledHeading>
          <DateAndTimeComponent>
            {publishDate} / {timeToRead} min read
          </DateAndTimeComponent>
          {tags && tags.length && (
            <TagsWrapper>
              {tags.map((tag) => (
                <Tag key={tag} size="small">
                  {tag}
                </Tag>
              ))}
            </TagsWrapper>
          )}
        </TextContentWrapper>
        <ArrowWrapper aria-hidden="true">
          <Icon iconName="ArrowRight" />
        </ArrowWrapper>
      </Container>
    </Link>
  );
};
