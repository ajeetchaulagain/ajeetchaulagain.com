import React from 'react';
import {
  MasterLayout,
  ProjectList,
  SEO,
  ContentRenderer,
  SectionHeading,
  HeroBlank,
} from 'components';
import { useProjectList } from 'hooks';
import { ProjectCardDecorator } from 'markdown-decorators';

const ProjectsPage = () => {
  const projectList = useProjectList();
  const projects = projectList.map((project) => ProjectCardDecorator(project));

  return (
    <MasterLayout>
      <SEO title="Projects" description="List of projects" />
      <HeroBlank />
      <ContentRenderer>
        <SectionHeading
          level="h1"
          eyebrow="Open source"
          title="Projects"
          description="Side projects and experiments, each with its source on GitHub."
        />
        <ProjectList projects={projects} />
      </ContentRenderer>
    </MasterLayout>
  );
};

export default ProjectsPage;
