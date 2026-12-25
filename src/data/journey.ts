export interface JourneyMilestone {
  id: string;
  year: string;
  title: string;
  role: string;
  summary: string;
  achievements: string[];
  focusTags: string[];
}

export interface ExperiencePillar {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  items: string[];
}

export const experiencePillars: ExperiencePillar[] = [
  {
    id: 'qa-testing',
    code: '01',
    title: 'Quality Assurance & Testing',
    items: [
      'Analyze business requirements to catch gaps, risks, and edge cases early.',
      'Execute Functional, Regression, Smoke, UI, and End-to-End testing.',
      'Automate API & UI suites using REST Assured, Selenium, Java, and TestNG.',
      'Validate backend data consistency with SQL and manage the defect lifecycle.',
    ],
  },
  {
    id: 'production-quality',
    code: '02',
    title: 'Production Quality & Release Support',
    items: [
      'Run post-deployment smoke tests on critical business workflows.',
      'Investigate production issues with engineering teams and verify fixes.',
      'Maintain release visibility through daily testing logs and quality reports.',
    ],
  },
  {
    id: 'coordination-collaboration',
    code: '03',
    title: 'Cross-functional Coordination & Client Collaboration',
    subtitle: 'Expanded ownership on the Rabeh platform.',
    items: [
      'Join client meetings to clarify requirements and change requests.',
      'Translate business needs into actionable tasks across Backend, Frontend, UI/UX, and DevOps.',
      'Track delivery priorities, unblock teams, and validate implemented features.',
    ],
  },
];

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: 'milestone-2023',
    year: '2023',
    title: 'Joining MegaDev & QA Foundations',
    role: 'Software Test Engineer | Nov 2023',
    summary:
      'Started at MegaDev applying Computer Science and ISTQB CTFL foundations to real-world product delivery.',
    achievements: [
      'Designed and executed Functional, Regression, Smoke, and E2E test scenarios.',
      'Validated backend behavior and data integrity using SQL and Postman.',
    ],
    focusTags: ['MegaDev', 'ISTQB CTFL', 'Manual & E2E', 'SQL'],
  },
  {
    id: 'milestone-2024',
    year: '2024',
    title: 'Sole QA Ownership Across Multiple Products',
    role: 'Sole QA Engineer | Multi-Product Delivery',
    summary:
      'Owned end-to-end testing across Fatoora (ZATCA E-Invoicing), Accounting, Dar Elsokar, and Laborex.',
    achievements: [
      'Tested complex permission models, financial rules, and UAT configurations.',
      'Maintained defect tracking, fix verification, and daily quality reports.',
    ],
    focusTags: ['QA Ownership', 'UAT', 'Fatoora / ZATCA', 'Accounting'],
  },
  {
    id: 'milestone-2025',
    year: '2025',
    title: 'API & UI Automation + Client Coordination',
    role: 'QA Automation & Product Collaboration',
    summary:
      'Expanded into REST Assured and Selenium automation while leading cross-functional coordination on Rabeh.',
    achievements: [
      'Built data-driven API & UI regression suites using Java, REST Assured, Selenium, and TestNG.',
      'Clarified client change requests and coordinated delivery across Backend, Frontend, UI/UX, and DevOps.',
    ],
    focusTags: ['REST Assured', 'Selenium', 'TestNG', 'Client Collaboration'],
  },
  {
    id: 'milestone-2026',
    year: '2026',
    title: 'Production Quality & QA Monitoring Agent',
    role: 'MegaDev | Nov 2023 – Present',
    summary:
      'Championing production quality at MegaDev while building a personal QA Monitoring Agent with Java, REST Assured, and Telegram.',
    achievements: [
      'Owned post-deployment production smoke testing and customer issue investigation.',
      'Built the QA Monitoring Agent to automate daily API health checks and alerts.',
    ],
    focusTags: ['Production Testing', 'Issue Investigation', 'QA Monitoring Agent'],
  },
];
