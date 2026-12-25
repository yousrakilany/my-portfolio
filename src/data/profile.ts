export interface StatItem {
  label: string;
  value: string;
  note: string;
}

export interface CredentialItem {
  id: string;
  type: 'Certification' | 'Education' | 'Courses & Training';
  title: string;
  issuer: string;
  period: string;
  highlights: string[];
}

export const aboutStats: StatItem[] = [
  {
    label: 'Experience',
    value: '3+ Yrs',
    note: 'QA & Product Collaboration',
  },
  {
    label: 'Products & Initiative',
    value: '8 + 1',
    note: '8 Products Tested + 1 Personal Project',
  },
  {
    label: 'Certification',
    value: 'ISTQB',
    note: 'CTFL · Achieved 2026',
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

export const credentialsData: CredentialItem[] = [
  {
    id: 'istqb-ctfl',
    type: 'Certification',
    title: 'ISTQB Certified Tester — Foundation Level (CTFL)',
    issuer: 'ISTQB',
    period: 'Achieved: 2026',
    highlights: [
      'Standardized software testing principles & test design techniques',
      'Functional, regression, smoke, E2E & UAT methodologies',
      'Structured defect management & static testing',
    ],
  },
  {
    id: 'cs-degree',
    type: 'Education',
    title: 'Bachelor of Computer Science',
    issuer: 'Faculty of Computers and Information — Tanta University',
    period: 'GPA: 3.36 (B+)',
    highlights: [
      'Database systems, SQL & data validation',
      'Object-oriented programming & software engineering',
    ],
  },
  {
    id: 'courses-workshops',
    type: 'Courses & Training',
    title: 'Courses & Training',
    issuer: 'Specialized QA & Automation',
    period: 'Continuous Learning',
    highlights: [
      'Automation Testing — Selenium, Java & TestNG | Moataz Nabil',
      'API Testing Automation — REST Assured & JUnit | Automation Test University',
      'Manual API Testing — Postman | Nezam Academy',
      'Software Testing Fundamentals | GDSC Testing Workshop',
      'Performance Testing Basics | JMeter',
      'QA Workshops & Sessions | Rania Moshtar & Omar Zidan',
    ],
  },
];
