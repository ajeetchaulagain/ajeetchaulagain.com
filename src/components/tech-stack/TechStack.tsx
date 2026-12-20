import React from 'react';
import { TechStackGroup } from 'data/techStack';
import { Grid, Card, GroupTitle, Chips, Chip } from './styles';

type TechStackProps = {
  groups: TechStackGroup[];
};

export const TechStack = ({ groups }: TechStackProps) => {
  return (
    <Grid>
      {groups.map(({ title, items }) => (
        <Card key={title}>
          <GroupTitle>{title}</GroupTitle>
          <Chips>
            {items.map((item) => (
              <Chip key={item}>{item}</Chip>
            ))}
          </Chips>
        </Card>
      ))}
    </Grid>
  );
};
