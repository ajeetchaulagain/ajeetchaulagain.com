import React from 'react';
import {
  MasterLayout,
  GetInTouchSection,
  SEO,
  BlogPostCardList,
  ContentRenderer,
  SectionHeading,
  HeroBlank,
} from 'components';
import { useBlogPostList } from 'hooks';
import { BlogPostCardDecorator } from 'markdown-decorators';

const BlogPage = () => {
  const blogPostList = useBlogPostList();
  const blogs = blogPostList.map((blogPost) => BlogPostCardDecorator(blogPost));

  return (
    <MasterLayout>
      <SEO
        title="Articles"
        description="Recent articles and tutorials from me"
      />
      <HeroBlank />
      <ContentRenderer>
        <SectionHeading
          level="h1"
          eyebrow="Writing"
          title="Articles & Tutorials"
          description="Write-ups on what I learn from side projects and professional work."
        />
        <BlogPostCardList blogs={blogs} />
      </ContentRenderer>
      <ContentRenderer>
        <GetInTouchSection />
      </ContentRenderer>
    </MasterLayout>
  );
};
export default BlogPage;
