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
  items: string[];
}

export const experiencePillars: ExperiencePillar[] = [
  {
    id: 'quality-engineering',
    code: '01',
    title: 'Quality Engineering',
    items: [
      'Functional, Regression, Smoke, and End-to-End Testing.',
      'API Testing and Automation using REST Assured.',
      'UI Automation using Selenium.',
      'SQL and Backend Data Validation.',
      'Defect Management and Verification.',
    ],
  },
  {
    id: 'product-collaboration',
    code: '02',
    title: 'Product & Client Collaboration',
    items: [
      'Requirements Analysis and Gap Identification.',
      'Understanding Client Needs and Business Workflows.',
      'Cross-functional Coordination.',
      'Task Follow-up and Delivery Alignment.',
      'Communication with Clients and Engineering Teams.',
    ],
  },
  {
    id: 'production-quality',
    code: '03',
    title: 'Production Quality',
    items: [
      'Production Smoke Testing.',
      'Release Validation.',
      'Issue Investigation and Client Support.',
      'Regression Verification.',
    ],
  },
];

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: 'milestone-2023',
    year: '2023',
    title: 'QA Foundations & Manual Testing',
    role: 'MegaDev · Software Test Engineer',
    summary:
      'Started my professional journey at MegaDev, building practical experience in functional, API, and database testing.',
    achievements: [
      'Started my professional journey at MegaDev.',
      'Built practical experience in functional, regression, and end-to-end testing.',
      'Worked with Postman and SQL for API and database validation.',
    ],
    focusTags: ['MegaDev', 'Functional & E2E', 'Postman', 'SQL'],
  },
  {
    id: 'milestone-2024',
    year: '2024',
    title: 'Sole QA Ownership & Multi-Product Testing',
    role: 'Sole QA Engineer · Multi-Product',
    summary:
      'Took ownership of QA activities across multiple products, business-critical workflows, and varying client configurations.',
    achievements: [
      'Took ownership of QA activities across multiple products.',
      'Designed and executed business-critical test scenarios.',
      'Managed defect reporting, verification, and regression cycles.',
      'Worked with different client configurations and workflows.',
    ],
    focusTags: ['Sole QA Ownership', 'Test Design', 'Regression', 'Client Workflows'],
  },
  {
    id: 'milestone-2025-2026',
    year: '2025–2026',
    title: 'API Automation, Product Collaboration & Production Support',
    role: 'QA Automation & Product Collaboration',
    summary:
      'Expanded into API and UI automation while collaborating with clients, coordinating cross-functional delivery, and supporting production releases.',
    achievements: [
      'Developed API regression automation using Java, REST Assured, and TestNG.',
      'Implemented UI automation using Selenium.',
      'Collaborated with clients and technical teams to clarify requirements.',
      'Coordinated tasks and followed up on implementation and delivery.',
      'Supported production releases, smoke testing, and issue investigation.',
    ],
    focusTags: ['REST Assured', 'Selenium', 'TestNG', 'Product Collaboration', 'Production Support'],
  },
];
