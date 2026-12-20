export type TechStackGroup = {
  title: string;
  items: string[];
};

export const techStack: TechStackGroup[] = [
  {
    title: 'Frontend',
    items: ['TypeScript', 'React', 'Next.js', 'Vue', 'Nuxt'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'NestJS', 'GraphQL', 'REST'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'GitHub Actions', 'Buildkite'],
  },
  {
    title: 'Testing',
    items: ['Jest', 'Cypress', 'Playwright'],
  },
];
