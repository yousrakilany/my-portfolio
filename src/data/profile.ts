export interface StatItem {
  label: string;
  value: string;
  note: string;
}

export interface ThinkStep {
  step: string;
  title: string;
  description: string;
}

export interface CredentialItem {
  id: string;
  type: 'Certification' | 'Education' | 'Courses & Training';
  title: string;
  issuer: string;
  period: string;
  description: string;
  highlights: string[];
}

export const aboutStats: StatItem[] = [
  {
    label: 'Experience',
    value: '3+ Yrs',
    note: 'QA, API & Production Support',
  },
  {
    label: 'Products Tested',
    value: '9',
    note: 'Enterprise & Personal Systems',
  },
  {
    label: 'Certification',
    value: 'ISTQB',
    note: 'Foundation Level (CTFL)',
  },
  {
    label: 'B.Sc. CS GPA',
    value: '3.36',
    note: 'Tanta University (B+)',
  },
];

export const personalInfoCards = [
  { label: 'Company', value: 'MegaDev (Nov 2023 – Present)' },
  { label: 'Location', value: 'Tanta, Egypt' },
];

export const howIThinkSteps: ThinkStep[] = [
  {
    step: '01',
    title: 'Understand',
    description:
      'Understand the client’s needs, the problem, and the expected business outcome.',
  },
  {
    step: '02',
    title: 'Analyze',
    description:
      'Break down requirements, workflows, dependencies, and potential risks.',
  },
  {
    step: '03',
    title: 'Coordinate',
    description:
      'Communicate requirements clearly and follow up with the relevant technical teams.',
  },
  {
    step: '04',
    title: 'Validate',
    description:
      'Test the implementation through functional, API, regression, and production testing.',
  },
  {
    step: '05',
    title: 'Improve',
    description:
      'Investigate issues, communicate findings, and help ensure continuous product quality.',
  },
];

export const credentialsData: CredentialItem[] = [
  {
    id: 'istqb-ctfl',
    type: 'Certification',
    title: 'ISTQB Certified Tester — Foundation Level (CTFL)',
    issuer: 'ISTQB',
    period: 'Certified',
    description:
      'Standardized software testing principles, test design techniques, static testing, and defect management.',
    highlights: [
      'Functional, regression, smoke, E2E & UAT methodologies',
      'Risk-based test design & structured defect tracking',
    ],
  },
  {
    id: 'cs-degree',
    type: 'Education',
    title: 'Bachelor of Computer Science',
    issuer: 'Faculty of Computers and Information — Tanta University',
    period: 'GPA: 3.36 (B+)',
    description:
      'Technical foundation in computer science, databases, software engineering, and problem solving.',
    highlights: [
      'Database systems, SQL & data validation',
      'Object-oriented programming & software engineering',
    ],
  },
  {
    id: 'courses-workshops',
    type: 'Courses & Training',
    title: 'Specialized QA & Automation Training',
    issuer: 'Courses, Academies & Workshops',
    period: 'Continuous Learning',
    description:
      'Hands-on training across UI automation, API automation, performance testing, and practical QA.',
    highlights: [
      'Automation Testing — Selenium, Java & TestNG | Udemy (Moataz Nabil)',
      'API Testing Automation — REST Assured & JUnit | Automation Test University',
      'Manual API Testing — Postman | Nezam Academy',
      'Software Testing Fundamentals | GDSC Testing Workshop',
      'Performance Testing Basics | JMeter',
      'QA Workshops & Sessions | Rania Moshtar & Omar Zidan',
    ],
  },
];
