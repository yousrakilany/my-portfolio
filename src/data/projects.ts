export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectItem {
  id: string;
  featured?: boolean;
  tier: 'primary' | 'other';
  title: string;
  subtitle: string;
  category: string;
  shortDescription: string;
  role: string;
  technologies: string[];
  accentVariant: 'blush' | 'lavender' | 'plum' | 'rose' | 'lilac';
  overview: string;
  businessProblem: string;
  responsibilities: string[];
  technicalApproach: string;
  testingStrategy: string[];
  challengesAndSolutions: ProjectChallenge[];
  results: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'rabeh-drivers-platform',
    featured: true,
    tier: 'primary',
    title: 'Rabeh — Drivers Management Platform',
    subtitle: 'Main Featured Case Study · QA Ownership & Product Coordination',
    category: 'QA Ownership · API Automation · Product Coordination · Production Support',
    shortDescription:
      'A multi-client drivers management platform involving different business workflows and customer requirements—where I served as sole QA engineer and cross-functional coordinator.',
    role: 'Sole QA Engineer & Product Coordinator',
    technologies: [
      'REST Assured',
      'TestNG',
      'Selenium',
      'Java',
      'SQL',
      'API Testing',
      'Production Smoke',
    ],
    accentVariant: 'lavender',
    overview:
      'Rabeh is a multi-client drivers management platform involving diverse business workflows, client configurations, and permission scenarios. Working as the sole QA engineer, I owned the testing process from requirement analysis through production verification.',
    businessProblem:
      'Supporting multiple clients with varying configurations and frequent change requests required tight coordination between client expectations, engineering execution, and release stability across Backend, Frontend, UI/UX, and DevOps.',
    responsibilities: [
      'Worked as the sole QA engineer, taking full ownership of the testing process.',
      'Designed and executed test scenarios covering business-critical workflows.',
      'Performed API testing and developed automated regression tests using REST Assured and TestNG.',
      'Implemented UI automation using Selenium and worked with multiple client configurations and permission scenarios.',
      'Participated in client meetings and discussions to understand problems and new requirements.',
      'Coordinated requirements and followed up with development teams throughout implementation.',
      'Tracked tasks, priorities, blockers, and delivery progress across Backend, Frontend, UI/UX, and DevOps.',
      'Investigated customer-reported issues, performed production smoke testing after deployments, and prepared daily testing logs and reports.',
    ],
    technicalApproach:
      'Combined early requirement clarification and client communication with structured manual/exploratory testing, REST Assured + TestNG API regression automation, Selenium UI automation, and post-deployment production verification.',
    testingStrategy: [
      'Requirement analysis & gap identification before implementation',
      'Multi-client configuration & role-based permission testing',
      'Automated API regression suites with REST Assured & TestNG',
      'Post-deployment production smoke testing & daily testing logs',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Managing diverse client configurations, permission scenarios, and evolving change requests.',
        solution: 'Participated directly in client discussions to clarify needs, translated requirements into actionable tasks, and followed up with engineering teams through validation.',
      },
      {
        challenge: 'Ensuring critical workflows remain stable after frequent deployments across teams.',
        solution: 'Combined REST Assured API regression automation with post-deployment production smoke checks and daily testing logs.',
      },
    ],
    results:
      'Maintained end-to-end quality ownership across testing, cross-functional coordination, client communication, issue investigation, and production release verification.',
  },
  {
    id: 'api-automation-framework',
    tier: 'primary',
    title: 'API Automation Framework',
    subtitle: 'Java · REST Assured · TestNG',
    category: 'API Test Automation',
    shortDescription:
      'Developed API automation scripts to support regression testing across different client environments.',
    role: 'QA Automation Engineer',
    technologies: ['Java', 'REST Assured', 'TestNG', 'Data-Driven Testing', 'API Validation'],
    accentVariant: 'plum',
    overview:
      'Developed modular API automation scripts using Java, REST Assured, and TestNG to support regression testing across different client environments and integrations.',
    businessProblem:
      'Validating API workflows and business rules repeatedly across multiple client environments required a structured, reusable automated approach.',
    responsibilities: [
      'Automated API workflows using REST Assured.',
      'Used TestNG for test execution and suite organization.',
      'Implemented data-driven testing for multiple customer scenarios.',
      'Validated API responses and business rules.',
      'Organized reusable authentication and helper utilities.',
      'Supported regression testing across multiple integrations.',
    ],
    technicalApproach:
      'Structured reusable authentication and request helper utilities in Java with TestNG execution and data-driven test inputs for multi-customer coverage.',
    testingStrategy: [
      'Data-driven execution across multiple customer scenarios',
      'API response and business rule assertions',
      'Reusable authentication and helper utilities',
      'Cross-integration regression support',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Testing the same API workflows across multiple client environments and customer configurations.',
        solution: 'Implemented data-driven testing with TestNG alongside centralized authentication and helper utilities.',
      },
    ],
    results:
      'Provided repeatable automated API regression coverage across multiple client environments and integrations.',
  },
  {
    id: 'accounting-module',
    tier: 'primary',
    title: 'Accounting Module',
    subtitle: 'Business Rules · API · SQL · Permissions',
    category: 'Financial & Data Integrity QA',
    shortDescription:
      'Validated accounting business rules, APIs, SQL database consistency, role permissions, and Create, View, Edit, and Delete scenarios.',
    role: 'Software Test Engineer',
    technologies: ['Business Rules', 'API Testing', 'SQL', 'Permissions', 'CRUD Scenarios'],
    accentVariant: 'lilac',
    overview:
      'Verified core accounting workflows and financial business rules across UI, API, and database layers.',
    businessProblem:
      'Accounting modules require strict accuracy between user-facing calculations, API responses, role permissions, and persisted database records.',
    responsibilities: [
      'Validated accounting business rules and financial workflows.',
      'Performed API testing and verified responses.',
      'Used SQL to validate database records and data consistency.',
      'Tested role-based permission scenarios.',
      'Executed Create, View, Edit, and Delete (CRUD) scenarios.',
    ],
    technicalApproach:
      'Cross-checked UI behavior against API payloads and ran direct SQL queries to confirm data integrity and role-based access rules.',
    testingStrategy: [
      'Accounting workflow & business rule verification',
      'API response validation',
      'SQL database record & consistency checks',
      'Role-based permission scenario testing',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Ensuring financial records persisted accurately across permission-restricted actions.',
        solution: 'Combined API validation with direct SQL database verification across different user permission levels.',
      },
    ],
    results:
      'Verified data consistency and business rule compliance across accounting workflows, APIs, and database records.',
  },
  {
    id: 'fatoora-zatca',
    tier: 'primary',
    title: 'Fatoora — E-Invoicing & ZATCA Integration',
    subtitle: 'Saudi Arabia · Manual Testing · UAT',
    category: 'E-Invoicing & Regulatory UAT',
    shortDescription:
      'Tested electronic invoicing workflows including Tax Invoices, Simplified Invoices, Credit/Debit Notes, and Quotations against ZATCA requirements.',
    role: 'Software Test Engineer',
    technologies: ['Manual Testing', 'UAT', 'ZATCA Workflows', 'Business Validation'],
    accentVariant: 'rose',
    overview:
      'Conducted manual and User Acceptance Testing (UAT) for electronic invoicing workflows aligned with Saudi Arabia ZATCA integration requirements.',
    businessProblem:
      'Electronic invoicing requires strict adherence to document types, submission flows, and customer/product configurations.',
    responsibilities: [
      'Tested electronic invoicing workflows.',
      'Validated Tax Invoices, Simplified Invoices, Credit Notes, Debit Notes, and Quotations.',
      'Tested invoice creation and submission workflows.',
      'Designed UAT scenarios covering customer and product configurations.',
      'Validated system behavior against business requirements.',
    ],
    technicalApproach:
      'Designed structured UAT scenarios covering every invoice document type and configuration combination against business specifications.',
    testingStrategy: [
      'Document type coverage: Tax, Simplified, Credit Note, Debit Note, Quotations',
      'Invoice creation & submission workflow validation',
      'Customer & product configuration UAT scenarios',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Validating multiple invoice types across varied customer and product configurations.',
        solution: 'Designed dedicated UAT scenarios mapping each configuration and invoice type directly to business requirements.',
      },
    ],
    results:
      'Validated electronic invoicing creation, submission, and configuration behavior against business and ZATCA requirements.',
  },
  {
    id: 'sigma-app',
    tier: 'other',
    title: 'Sigma App — Education System',
    subtitle: 'Manual Testing · Regression Testing',
    category: 'Education Platform QA',
    shortDescription:
      'Executed manual and regression testing, reported defects, verified fixes, and supported stability across testing cycles.',
    role: 'Software Test Engineer',
    technologies: ['Manual Testing', 'Regression Testing', 'Defect Management'],
    accentVariant: 'blush',
    overview:
      'Supported quality assurance for the Sigma App education system across iterative testing cycles.',
    businessProblem:
      'Maintaining application stability across ongoing updates required consistent regression coverage and clear defect follow-up.',
    responsibilities: [
      'Executed manual and regression testing.',
      'Reported defects and verified fixes.',
      'Supported application stability across testing cycles.',
    ],
    technicalApproach:
      'Executed structured manual and regression test passes with clear defect reporting and fix verification.',
    testingStrategy: [
      'Manual functional testing',
      'Regression testing across release cycles',
      'Defect reporting & fix verification',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Keeping core education workflows stable across consecutive testing cycles.',
        solution: 'Maintained thorough regression execution and verified fixes promptly.',
      },
    ],
    results:
      'Supported application stability and defect resolution across Sigma App testing cycles.',
  },
  {
    id: 'dar-elsokar',
    tier: 'other',
    title: 'Dar Elsokar — Medical System',
    subtitle: 'Requirements Analysis · Manual & API Testing',
    category: 'Healthcare System QA',
    shortDescription:
      'Analyzed system documentation and business requirements, performed manual and API testing, and validated backend functionality.',
    role: 'Software Test Engineer',
    technologies: ['Requirements Analysis', 'Manual Testing', 'API Testing', 'Defect Tracking'],
    accentVariant: 'lavender',
    overview:
      'Tested the Dar Elsokar medical system from early documentation analysis through manual, API, and backend validation.',
    businessProblem:
      'Medical system workflows require clear requirement alignment and reliable backend behavior.',
    responsibilities: [
      'Analyzed system documentation and business requirements.',
      'Performed manual and API testing.',
      'Validated backend functionality.',
      'Documented and tracked defects.',
    ],
    technicalApproach:
      'Started with thorough documentation and requirement analysis before executing manual UI and backend API checks.',
    testingStrategy: [
      'System documentation & requirement analysis',
      'Manual functional & API testing',
      'Backend functionality validation & defect tracking',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Ensuring backend behavior matched documented medical system requirements.',
        solution: 'Paired requirement analysis with direct API testing and structured defect tracking.',
      },
    ],
    results:
      'Validated backend and functional behavior against documented requirements with clear defect tracking.',
  },
  {
    id: 'task-manager-app',
    tier: 'other',
    title: 'Task Manager Application',
    subtitle: 'Manual Testing · API Testing · SQL',
    category: 'Productivity & Data QA',
    shortDescription:
      'Tested core application functionality, validated API behavior, and verified database records using SQL.',
    role: 'Software Test Engineer',
    technologies: ['Manual Testing', 'API Testing', 'SQL'],
    accentVariant: 'plum',
    overview:
      'Performed functional, API, and SQL database testing for the Task Manager Application.',
    businessProblem:
      'Task state updates needed to remain consistent across user actions, API responses, and database records.',
    responsibilities: [
      'Tested core application functionality.',
      'Validated API behavior.',
      'Verified database records using SQL.',
    ],
    technicalApproach:
      'Verified end-to-end task operations by pairing functional UI tests with API validation and SQL record checks.',
    testingStrategy: [
      'Core functional testing',
      'API behavior validation',
      'SQL database record verification',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Confirming task state changes persisted accurately in the database.',
        solution: 'Used SQL queries alongside API checks to verify persisted records after each operation.',
      },
    ],
    results:
      'Verified core task management functionality, API behavior, and database record integrity.',
  },
  {
    id: 'laborex-distribution',
    tier: 'other',
    title: 'Laborex Distribution System',
    subtitle: 'Manual Testing · Regression · End-to-End Scenarios',
    category: 'Distribution & Logistics QA',
    shortDescription:
      'Executed manual, regression, and end-to-end business scenarios with structured defect reporting and fix verification.',
    role: 'Software Test Engineer',
    technologies: ['Manual Testing', 'Regression Testing', 'End-to-End Testing', 'Defect Management'],
    accentVariant: 'lilac',
    overview:
      'Tested end-to-end distribution workflows in the Laborex Distribution System across manual and regression cycles.',
    businessProblem:
      'Distribution workflows span multiple interconnected steps where regressions can disrupt operational flow.',
    responsibilities: [
      'Executed manual and regression testing.',
      'Tested end-to-end business scenarios.',
      'Reported defects and verified fixes.',
    ],
    technicalApproach:
      'Focused on complete end-to-end business scenarios supported by regression testing and fix verification.',
    testingStrategy: [
      'End-to-end business scenario testing',
      'Manual & regression test execution',
      'Defect reporting & fix verification',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Validating multi-step distribution scenarios across connected modules.',
        solution: 'Executed end-to-end business scenarios covering the full operational lifecycle.',
      },
    ],
    results:
      'Verified end-to-end distribution business scenarios and tracked defects through resolution.',
  },
  {
    id: 'qa-monitoring-agent',
    tier: 'primary',
    title: 'QA Monitoring Agent',
    subtitle: 'Personal Technical Project · Java · REST Assured · Telegram',
    category: 'Personal Technical Project',
    shortDescription:
      'Personal technical project using Java and REST Assured for automated daily smoke checks, monitoring API responses and business indicators with Telegram reporting.',
    role: 'Creator & QA Engineer',
    technologies: ['Java', 'REST Assured', 'Smoke Checks', 'Telegram Reporting'],
    accentVariant: 'rose',
    overview:
      'A personal technical project built with Java and REST Assured to automate daily smoke checks, monitor API responses and business indicators, and improve visibility into system health via Telegram reporting.',
    businessProblem:
      'Manual daily smoke checks take time and delay visibility when an environment or critical endpoint degrades.',
    responsibilities: [
      'Built automated daily smoke checks using Java and REST Assured.',
      'Monitored API responses and key business indicators.',
      'Integrated Telegram reporting to improve visibility into system health.',
    ],
    technicalApproach:
      'Combining Java and REST Assured smoke checks with automated Telegram notifications for fast quality visibility.',
    testingStrategy: [
      'Automated daily smoke checks',
      'Endpoint health verification',
      'Automated Telegram status reporting',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Providing immediate, low-friction visibility into daily smoke check outcomes.',
        solution: 'Routed automated smoke check summaries directly to Telegram.',
      },
    ],
    results:
      'Ongoing personal initiative; project details and implementation status are being documented as development progresses.',
  },
];
