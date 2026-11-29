import { ExperienceItem } from '../types';

export const experienceData: ExperienceItem[] = [
  {
    id: 'zeus-learning',
    company: 'Zeus Learning',
    role: 'Software Engineer',
    period: 'June 2025 – Present',
    isCurrent: true,
    location: 'Mumbai, India',
    summary:
      'Engineering core frontend features, accessible interaction patterns, and automated test suites for educational web applications.',
    technologies: [
      'React.js',
      'TypeScript',
      'JavaScript',
      'Playwright',
      'WCAG 2.1',
      'HTML5/CSS3',
      'Git',
    ],
    engineeringContributions: [
      'Built drag-and-drop interactions for different question types.',
      'Improved keyboard access, tab order, and focus handling.',
      'Fixed responsive UI issues and improved usability.',
      'Added Playwright tests for learner flows and question submission.',
      'Partnered with design, product, and QA to deliver React features.',
    ],
  },
];
