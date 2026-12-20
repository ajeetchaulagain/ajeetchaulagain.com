import React from 'react';
import styled from 'styled-components';
import breakpoint from 'styled-components-breakpoint';
import { ProjectCard, ProjectCardProps } from '../project-card';

type ProjectListProps = {
  projects: ProjectCardProps[];
};

const ProjectCardWrapper = styled.div`
  display: flex;
`;

const Container = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  ${breakpoint('md')`
    grid-template-columns: repeat(2, minmax(0, 1fr));
  `}
`;

export const ProjectList = ({ projects }: ProjectListProps): JSX.Element => {
  return (
    <Container>
      {projects &&
        projects.map((project) => {
          return (
            <ProjectCardWrapper key={project.title}>
              <ProjectCard {...project} />
            </ProjectCardWrapper>
          );
        })}
    </Container>
  );
};
