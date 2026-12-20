import React from 'react';
import styled from 'styled-components';
import { mt } from 'styled-components-spacing';
import {
  LandingPageHero,
  ProjectList,
  MasterLayout,
  SEO,
  ContentRenderer,
  ButtonLink,
  BlogPostCardList,
  HeadingProps,
  GetInTouchSection,
  SectionHeading,
  TechStack,
} from 'components';
import { useBlogPostList, useProjectList } from 'hooks';
import { techStack } from 'data/techStack';
import {
  BlogPostCardDecorator,
  ProjectCardDecorator,
} from 'markdown-decorators';

export type BlogPostCardDecoratorOptions = {
  headingProps?: HeadingProps;
};

export type ProjectCardDecoratorOptions = {
  headingProps?: HeadingProps;
};

const blogPostCardDecoratorOptions: BlogPostCardDecoratorOptions = {
  headingProps: {
    level: 'h3',
    size: 'small',
    type: 'serif',
  },
};

const projectCardDecoratorOptions: ProjectCardDecoratorOptions = {
  headingProps: {
    level: 'h3',
    size: 'small',
    type: 'serif',
  },
};

const StyledButtonLink = styled(ButtonLink)`
  ${mt(5)};
`;

const IndexPage = () => {
  const blogPostList = useBlogPostList();
  const projectList = useProjectList();

  const projects = projectList.map((project) =>
    ProjectCardDecorator(project, projectCardDecoratorOptions)
  );
  const blogs = blogPostList.map((blogPost) =>
    BlogPostCardDecorator(blogPost, blogPostCardDecoratorOptions)
  );

  return (
    <MasterLayout>
      <SEO />
      <LandingPageHero />
      <ContentRenderer>
        <SectionHeading
          eyebrow="01 — Writing"
          title="Notes from the build"
          description="Recent articles on TypeScript, Node.js, AWS and the tooling around them."
        />
        <BlogPostCardList blogs={blogs} />
        <StyledButtonLink
          to="/blog"
          text="View All Articles →"
          variant="text"
          color="primary"
          size="large"
        />
      </ContentRenderer>
      <ContentRenderer>
        <SectionHeading
          eyebrow="02 — Projects"
          title="Things I've shipped in the open"
          description="Side projects and experiments, each with its source on GitHub."
        />
        <ProjectList projects={projects} />
        <StyledButtonLink
          to="/projects"
          text="View All Projects →"
          variant="text"
          color="primary"
          size="large"
        />
      </ContentRenderer>

      <ContentRenderer>
        <SectionHeading
          eyebrow="03 — Stack"
          title="Tools I reach for"
          description="The languages, frameworks and platforms I use day to day."
        />
        <TechStack groups={techStack} />
      </ContentRenderer>

      <ContentRenderer>
        <GetInTouchSection />
      </ContentRenderer>
    </MasterLayout>
  );
};

export default IndexPage;
