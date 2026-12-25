export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: 'blush' | 'lavender' | 'plum';
  skills: {
    name: string;
  }[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'testing',
    title: 'Testing',
    subtitle: 'Structured test design, execution & defect lifecycle',
    accent: 'blush',
    skills: [
      { name: 'Manual Testing' },
      { name: 'Functional Testing' },
      { name: 'Regression Testing' },
      { name: 'Smoke Testing' },
      { name: 'End-to-End Testing' },
      { name: 'UAT' },
      { name: 'Static Testing' },
      { name: 'Test Design' },
      { name: 'Defect Management' },
    ],
  },
  {
    id: 'api-testing',
    title: 'API Testing & Automation',
    subtitle: 'Contract validation & automated API suites',
    accent: 'lavender',
    skills: [
      { name: 'Postman' },
      { name: 'REST Assured' },
      { name: 'API Validation' },
    ],
  },
  {
    id: 'ui-automation',
    title: 'UI Automation',
    subtitle: 'Cross-browser automated user journeys',
    accent: 'plum',
    skills: [
      { name: 'Java' },
      { name: 'Selenium WebDriver' },
      { name: 'TestNG' },
      { name: 'Playwright' },
      { name: 'Puppeteer' },
    ],
  },
  {
    id: 'performance-testing',
    title: 'Performance Testing',
    subtitle: 'Load behavior & responsiveness checks',
    accent: 'blush',
    skills: [{ name: 'JMeter' }],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Backend state & data consistency',
    accent: 'lavender',
    skills: [
      { name: 'SQL' },
      { name: 'Database Testing' },
      { name: 'Data Validation' },
    ],
  },
  {
    id: 'cicd-vcs',
    title: 'CI/CD & Version Control',
    subtitle: 'Collaborative code & automated pipelines',
    accent: 'plum',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'GitHub Actions' },
    ],
  },
  {
    id: 'collaboration',
    title: 'Product & Collaboration',
    subtitle: 'Product alignment, clients & team coordination',
    accent: 'lavender',
    skills: [
      { name: 'Requirements Analysis' },
      { name: 'Client Communication' },
      { name: 'Task Coordination' },
      { name: 'Cross-functional Collaboration' },
      { name: 'Business Understanding' },
    ],
  },
];
