import {
  AcademicStream,
  CareerRecommendation,
  InternshipListing,
  LearningResource,
  Opportunity,
  StudentProject,
} from '../types/career';

export interface CareerBlueprint {
  title: string;
  category: string;
  description: string;
  requiredSkills: string[];
  typicalResponsibilities: string[];
  learningPath: string[];
  suitableStreams: AcademicStream[];
}

export const CAREER_BLUEPRINTS: CareerBlueprint[] = [
  {
    title: 'Data & Decision Analyst',
    category: 'Analytics & Data',
    description:
      'Turns messy organizational, customer, and financial datasets into clear dashboards, experiments, and actionable recommendations.',
    requiredSkills: ['SQL', 'Excel / Spreadsheets', 'Data Visualization', 'Python or R', 'Business Storytelling', 'Statistics'],
    typicalResponsibilities: [
      'Clean and join multi-source datasets using SQL and spreadsheets',
      'Build weekly KPI dashboards for product, finance, or operations teams',
      'Design and evaluate A/B tests or cohort retention studies',
      'Present concise insights and trade-offs to non-technical stakeholders',
    ],
    learningPath: [
      'Master SQL joins, aggregations, and window functions',
      'Learn structured problem framing & spreadsheet modeling',
      'Build 2 end-to-end case study dashboards with clear business takeaways',
      'Practice 15-minute executive data storytelling',
    ],
    suitableStreams: ['Engineering', 'Commerce', 'Science', 'Management', 'Interdisciplinary'],
  },
  {
    title: 'Associate Product Manager',
    category: 'Product & Strategy',
    description:
      'Bridges user research, business goals, and execution teams to define what gets built next and measure whether it solves real problems.',
    requiredSkills: ['User Research', 'Product Discovery', 'Metrics & Analytics', 'Wireframing', 'Stakeholder Communication', 'SQL'],
    typicalResponsibilities: [
      'Conduct user interviews and synthesize recurring pain points',
      'Write clear PRDs with measurable success metrics and scope trade-offs',
      'Prioritize roadmap backlogs alongside design, engineering, or ops teams',
      'Track feature adoption and iterate based on user feedback',
    ],
    learningPath: [
      'Learn structured product teardown frameworks',
      'Practice writing concise PRDs and low-fidelity wireframes in Figma',
      'Develop fluency in funnel metrics and SQL querying',
      'Ship one 0-to-1 prototype or campus problem-solving case study',
    ],
    suitableStreams: ['Engineering', 'Management', 'Arts & Humanities', 'Interdisciplinary', 'Commerce'],
  },
  {
    title: 'Financial & Valuation Analyst',
    category: 'Finance & Commerce',
    description:
      'Evaluates company performance, builds three-statement financial models, and supports capital allocation or investment decisions.',
    requiredSkills: ['Financial Modeling', 'Excel / Spreadsheets', 'Accounting Fundamentals', 'Valuation (DCF/Comps)', 'Market Research', 'Business Storytelling'],
    typicalResponsibilities: [
      'Build and audit 3-statement financial models and sensitivity tables',
      'Analyze quarterly earnings, unit economics, and industry benchmarks',
      'Prepare investment memos and valuation decks for leadership',
      'Monitor macroeconomic indicators and sector risks',
    ],
    learningPath: [
      'Solidify income statement, balance sheet, and cash flow linkages',
      'Build dynamic Excel valuation models without mouse shortcuts',
      'Write 2 public company equity research memos',
      'Learn basic SQL or Python for automating market data pulls',
    ],
    suitableStreams: ['Commerce', 'Management', 'Engineering', 'Science'],
  },
  {
    title: 'UX Researcher & Content Strategist',
    category: 'Design & Human Insights',
    description:
      'Investigates human behavior, tests product usability, and crafts clear interfaces and narratives that reduce friction.',
    requiredSkills: ['User Research', 'Qualitative Synthesis', 'Usability Testing', 'Information Architecture', 'UX Writing', 'Wireframing'],
    typicalResponsibilities: [
      'Plan and moderate qualitative interviews and usability studies',
      'Synthesize field observations into personas, journey maps, and insights',
      'Audit product copy and onboarding flows for clarity and accessibility',
      'Partner with designers and PMs to validate concepts before launch',
    ],
    learningPath: [
      'Learn non-leading interview design and affinity mapping',
      'Conduct a heuristic + usability teardown of an existing campus or consumer app',
      'Build a structured research repository case study',
      'Practice microcopy and accessibility (WCAG) fundamentals',
    ],
    suitableStreams: ['Arts & Humanities', 'Management', 'Interdisciplinary', 'Engineering'],
  },
  {
    title: 'Software & AI Application Engineer',
    category: 'Software & Engineering',
    description:
      'Designs, builds, and ships reliable web applications, APIs, and AI-enabled workflows that serve real users at scale.',
    requiredSkills: ['TypeScript / JavaScript', 'React & Frontend', 'APIs & Databases', 'Git & Testing', 'Problem Solving', 'AI Integration'],
    typicalResponsibilities: [
      'Architect responsive frontend interfaces and REST/GraphQL endpoints',
      'Model relational schemas and write tested, maintainable code',
      'Integrate LLM workflows with structured outputs and safe fallbacks',
      'Debug performance bottlenecks and collaborate through code reviews',
    ],
    learningPath: [
      'Strengthen TypeScript, React state management, and SQL fundamentals',
      'Build a full-stack application with authentication and real database persistence',
      'Write automated tests and deploy with CI/CD',
      'Document architecture decisions and measurable impact',
    ],
    suitableStreams: ['Engineering', 'Science', 'Interdisciplinary'],
  },
  {
    title: 'Policy, ESG & Impact Analyst',
    category: 'Policy & Sustainability',
    description:
      'Evaluates social, regulatory, and sustainability programs using mixed-methods research and clear policy briefs.',
    requiredSkills: ['Policy Research', 'Qualitative Synthesis', 'Data Visualization', 'Stakeholder Communication', 'Excel / Spreadsheets', 'Statistics'],
    typicalResponsibilities: [
      'Analyze public datasets and regulatory frameworks for impact assessments',
      'Synthesize stakeholder consultations into actionable policy memos',
      'Track ESG and sustainability KPIs across operations or partner programs',
      'Communicate findings clearly to leadership, nonprofits, or regulators',
    ],
    learningPath: [
      'Master structured policy memo and executive brief writing',
      'Combine qualitative coding with quantitative Excel/SQL analysis',
      'Publish an evidence-backed local sustainability or civic case study',
      'Follow verified public policy and climate datasets',
    ],
    suitableStreams: ['Arts & Humanities', 'Science', 'Commerce', 'Management', 'Interdisciplinary'],
  },
  {
    title: 'Strategy & Management Consultant',
    category: 'Consulting & Operations',
    description:
      'Solves ambiguous growth, operational, and market-entry problems through structured hypotheses and executive storytelling.',
    requiredSkills: ['Structured Problem Solving', 'Market Research', 'Excel / Spreadsheets', 'Business Storytelling', 'Financial Modeling', 'Stakeholder Communication'],
    typicalResponsibilities: [
      'Break ambiguous client problems into MECE issue trees',
      'Size markets and model unit economics under competing scenarios',
      'Interview domain experts and synthesize competitive benchmarks',
      'Deliver crisp recommendation slides with implementation roadmaps',
    ],
    learningPath: [
      'Practice MECE issue trees and rapid quantitative estimation',
      'Master slide storytelling (action titles + supporting charts)',
      'Complete 3 cross-industry business case competitions or simulations',
      'Pair financial literacy with basic SQL/BI dashboarding',
    ],
    suitableStreams: ['Management', 'Commerce', 'Engineering', 'Arts & Humanities', 'Science'],
  },
  {
    title: 'Scientific & Biotech Data Associate',
    category: 'Science & Research',
    description:
      'Applies statistical rigor, experimental analysis, and computational tooling to laboratory, clinical, or environmental research.',
    requiredSkills: ['Statistics', 'Python or R', 'Experimental Design', 'Data Visualization', 'Technical Writing', 'SQL'],
    typicalResponsibilities: [
      'Clean and analyze experimental or observational datasets',
      'Validate hypotheses using statistical tests and reproducible notebooks',
      'Visualize multi-variable trends for research teams',
      'Document protocols, limitations, and reproducible findings',
    ],
    learningPath: [
      'Build reproducible analysis workflows in Python or R',
      'Strengthen applied statistics and experimental validity checks',
      'Publish an open dataset analysis project with clear visualizations',
      'Learn SQL for querying structured research repositories',
    ],
    suitableStreams: ['Science', 'Engineering', 'Interdisciplinary'],
  },
];

export const CURATED_LEARNING_RESOURCES: Omit<LearningResource, 'progressPercent' | 'status' | 'whyRecommended'>[] = [
  {
    id: 'res-sqlbolt',
    title: 'SQLBolt: Interactive SQL Lessons & Queries',
    provider: 'SQLBolt',
    resourceType: 'interactive',
    url: 'https://sqlbolt.com/',
    skillName: 'SQL',
    difficulty: 'Beginner',
    estimatedHours: 5,
    isCurated: true,
  },
  {
    id: 'res-mode-sql',
    title: 'Mode Analytics SQL Tutorial (Joins & Window Functions)',
    provider: 'Mode',
    resourceType: 'guide',
    url: 'https://mode.com/sql-tutorial/',
    skillName: 'SQL',
    difficulty: 'Intermediate',
    estimatedHours: 8,
    isCurated: true,
  },
  {
    id: 'res-excel-modeling',
    title: 'Spreadsheet Modeling & Pivot Analysis Foundations',
    provider: 'Microsoft Learn',
    resourceType: 'course',
    url: 'https://support.microsoft.com/en-us/excel',
    skillName: 'Excel / Spreadsheets',
    difficulty: 'Beginner',
    estimatedHours: 6,
    isCurated: true,
  },
  {
    id: 'res-python-kaggle',
    title: 'Kaggle Learn: Python & Pandas Data Manipulation',
    provider: 'Kaggle',
    resourceType: 'interactive',
    url: 'https://www.kaggle.com/learn',
    skillName: 'Python or R',
    difficulty: 'Beginner',
    estimatedHours: 7,
    isCurated: true,
  },
  {
    id: 'res-dataviz-story',
    title: 'Data Visualization & Chart Design Principles',
    provider: 'Google / Observable Docs',
    resourceType: 'guide',
    url: 'https://observablehq.com/@d3/learn-d3',
    skillName: 'Data Visualization',
    difficulty: 'Intermediate',
    estimatedHours: 6,
    isCurated: true,
  },
  {
    id: 'res-stats-khan',
    title: 'Statistics & Probability for Decision Making',
    provider: 'Khan Academy',
    resourceType: 'course',
    url: 'https://www.khanacademy.org/math/statistics-probability',
    skillName: 'Statistics',
    difficulty: 'Beginner',
    estimatedHours: 8,
    isCurated: true,
  },
  {
    id: 'res-ux-nng',
    title: 'Nielsen Norman Group: UX Research Methods Field Guide',
    provider: 'NN/g',
    resourceType: 'documentation',
    url: 'https://www.nngroup.com/articles/which-ux-research-methods/',
    skillName: 'User Research',
    difficulty: 'Beginner',
    estimatedHours: 4,
    isCurated: true,
  },
  {
    id: 'res-figma-learn',
    title: 'Figma Design & Wireframing Fundamentals',
    provider: 'Figma Learn',
    resourceType: 'interactive',
    url: 'https://help.figma.com/hc/en-us/categories/360002051613',
    skillName: 'Wireframing',
    difficulty: 'Beginner',
    estimatedHours: 5,
    isCurated: true,
  },
  {
    id: 'res-react-docs',
    title: 'React Official Interactive Documentation',
    provider: 'React.dev',
    resourceType: 'documentation',
    url: 'https://react.dev/learn',
    skillName: 'React & Frontend',
    difficulty: 'Intermediate',
    estimatedHours: 10,
    isCurated: true,
  },
  {
    id: 'res-ts-handbook',
    title: 'TypeScript Handbook for Application Developers',
    provider: 'TypeScript',
    resourceType: 'documentation',
    url: 'https://www.typescriptlang.org/docs/handbook/intro.html',
    skillName: 'TypeScript / JavaScript',
    difficulty: 'Intermediate',
    estimatedHours: 7,
    isCurated: true,
  },
  {
    id: 'res-finance-cfa',
    title: 'Corporate Finance & Accounting Statement Linkages',
    provider: 'Corporate Finance Institute (Free Guides)',
    resourceType: 'guide',
    url: 'https://corporatefinanceinstitute.com/resources/accounting/',
    skillName: 'Financial Modeling',
    difficulty: 'Intermediate',
    estimatedHours: 8,
    isCurated: true,
  },
  {
    id: 'res-storytelling',
    title: 'Executive Communication & Pyramid Principle Guide',
    provider: 'Harvard Business Review / Open Guides',
    resourceType: 'guide',
    url: 'https://hbr.org/',
    skillName: 'Business Storytelling',
    difficulty: 'Beginner',
    estimatedHours: 4,
    isCurated: true,
  },
];

export const PROJECT_TEMPLATES: Omit<StudentProject, 'status'>[] = [
  {
    id: 'proj-campus-retention',
    title: 'Campus Placement & Skill Readiness Analytics Dashboard',
    summary:
      'Analyze multi-semester anonymized student skill and placement outcomes using SQL + interactive charts to identify high-leverage training interventions.',
    difficulty: 'Intermediate',
    toolsAndTech: ['SQL', 'Excel / Spreadsheets', 'Data Visualization', 'Business Storytelling'],
    alignedSkills: ['SQL', 'Data Visualization', 'Business Storytelling'],
    milestones: [
      { id: 'm1', title: 'Define 4 key analytical questions & clean sample dataset', completed: true },
      { id: 'm2', title: 'Write SQL cohort & conversion queries', completed: true },
      { id: 'm3', title: 'Design interactive executive dashboard view', completed: false },
      { id: 'm4', title: 'Publish 1-page insight brief with actionable recommendations', completed: false },
    ],
    showcaseUrl: '',
    githubRepoUrl: '',
    impactStatement: 'Demonstrates end-to-end SQL querying, metric design, and stakeholder-ready insight synthesis.',
    goalAlignment: 'Data & Decision Analyst',
  },
  {
    id: 'proj-product-teardown',
    title: 'Student Onboarding Friction Audit & Redesign Case Study',
    summary:
      'Conduct 5 structured student interviews, map onboarding drop-off points, and design an improved workflow with a testable prototype and success metrics.',
    difficulty: 'Beginner',
    toolsAndTech: ['User Research', 'Wireframing', 'Product Discovery', 'Metrics & Analytics'],
    alignedSkills: ['User Research', 'Wireframing', 'Product Discovery'],
    milestones: [
      { id: 'pm1', title: 'Recruit 5 peers and run 15-min usability sessions', completed: false },
      { id: 'pm2', title: 'Synthesize findings into a prioritized friction matrix', completed: false },
      { id: 'pm3', title: 'Create interactive low-fidelity wireframes', completed: false },
      { id: 'pm4', title: 'Draft 2-page PRD with north-star & guardrail metrics', completed: false },
    ],
    showcaseUrl: '',
    githubRepoUrl: '',
    impactStatement: 'Proves user empathy, structured prioritization, and measurable product thinking across any academic degree.',
    goalAlignment: 'Associate Product Manager',
  },
  {
    id: 'proj-valuation-memo',
    title: 'Public SaaS / Consumer Company 3-Statement Valuation Memo',
    summary:
      'Build a dynamic 5-year revenue & margin forecast with sensitivity analysis and write an institutional-style 3-page investment thesis.',
    difficulty: 'Intermediate',
    toolsAndTech: ['Excel / Spreadsheets', 'Financial Modeling', 'Valuation (DCF/Comps)', 'Market Research'],
    alignedSkills: ['Financial Modeling', 'Excel / Spreadsheets', 'Business Storytelling'],
    milestones: [
      { id: 'fm1', title: 'Extract 3 years of historical financials from annual filings', completed: false },
      { id: 'fm2', title: 'Build linked 3-statement & DCF sensitivity spreadsheet', completed: false },
      { id: 'fm3', title: 'Benchmark multiples against 4 peer companies', completed: false },
      { id: 'fm4', title: 'Write concise bull/bear investment memo', completed: false },
    ],
    showcaseUrl: '',
    githubRepoUrl: '',
    impactStatement: 'Gives finance, commerce, and management recruiters tangible proof of modeling discipline.',
    goalAlignment: 'Financial & Valuation Analyst',
  },
  {
    id: 'proj-civic-policy-brief',
    title: 'Urban Transit & Campus Sustainability Mixed-Methods Brief',
    summary:
      'Combine public ridership or emissions datasets with qualitative student surveys to propose a costed policy intervention.',
    difficulty: 'Beginner',
    toolsAndTech: ['Policy Research', 'Excel / Spreadsheets', 'Data Visualization', 'Qualitative Synthesis'],
    alignedSkills: ['Policy Research', 'Qualitative Synthesis', 'Data Visualization'],
    milestones: [
      { id: 'cp1', title: 'Gather open municipal dataset and design 10-question survey', completed: false },
      { id: 'cp2', title: 'Code qualitative responses into top 4 themes', completed: false },
      { id: 'cp3', title: 'Create 3 clear charts highlighting disparities and cost savings', completed: false },
      { id: 'cp4', title: 'Publish structured 1,200-word policy memo', completed: false },
    ],
    showcaseUrl: '',
    githubRepoUrl: '',
    impactStatement: 'Ideal portfolio anchor for Arts, Humanities, Science, and ESG-oriented students.',
    goalAlignment: 'Policy, ESG & Impact Analyst',
  },
  {
    id: 'proj-ai-study-companion',
    title: 'Full-Stack Academic Workflow Tracker with Structured AI Summaries',
    summary:
      'Build and deploy a responsive web app that helps students organize study sprints, track progress, and generate weekly reflections.',
    difficulty: 'Advanced',
    toolsAndTech: ['TypeScript / JavaScript', 'React & Frontend', 'APIs & Databases', 'Git & Testing'],
    alignedSkills: ['TypeScript / JavaScript', 'React & Frontend', 'APIs & Databases'],
    milestones: [
      { id: 'sw1', title: 'Design normalized database schema and TypeScript contracts', completed: false },
      { id: 'sw2', title: 'Implement responsive CRUD interface with validation', completed: false },
      { id: 'sw3', title: 'Add server-side AI endpoint with schema validation', completed: false },
      { id: 'sw4', title: 'Write unit tests and deploy live demo URL', completed: false },
    ],
    showcaseUrl: '',
    githubRepoUrl: '',
    impactStatement: 'Demonstrates production-minded engineering, clean UI, and safe API architecture.',
    goalAlignment: 'Software & AI Application Engineer',
  },
];

export const DEMO_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp-data-sprint',
    title: 'National Student Analytics & Storytelling Challenge (Sample)',
    organizer: 'Open Campus Data Collective',
    category: 'Competition',
    deadline: '2026-12-28',
    mode: 'Online',
    location: 'Remote (All India / Global)',
    description:
      'Analyze an open socioeconomic and education dataset and submit a 5-slide executive recommendation deck. Open to Commerce, Engineering, Science, and Arts teams.',
    eligibility: 'Undergraduate & Postgraduate students from any discipline',
    relevantStreams: ['Engineering', 'Commerce', 'Management', 'Science', 'Arts & Humanities', 'Interdisciplinary'],
    relevantSkills: ['SQL', 'Excel / Spreadsheets', 'Data Visualization', 'Business Storytelling'],
    url: 'https://www.kaggle.com/competitions',
    isDemoListing: true,
    bookmarked: false,
  },
  {
    id: 'opp-product-hack',
    title: 'Campus-to-Career AI & Product Hackathon (Sample)',
    organizer: 'University Innovation Hub',
    category: 'Hackathon',
    deadline: '2026-12-20',
    mode: 'Hybrid',
    location: 'Bengaluru / Online',
    description:
      '48-hour interdisciplinary build sprint pairing engineers, designers, business strategists, and humanities researchers to solve student workflow problems.',
    eligibility: 'Teams of 2–4 college students (mixed majors encouraged)',
    relevantStreams: ['Engineering', 'Management', 'Arts & Humanities', 'Interdisciplinary'],
    relevantSkills: ['Product Discovery', 'Wireframing', 'React & Frontend', 'Business Storytelling'],
    url: 'https://devpost.com/',
    isDemoListing: true,
    bookmarked: true,
  },
  {
    id: 'opp-finance-case',
    title: 'Inter-Collegiate Equity Research & Valuation Case Cup (Sample)',
    organizer: 'South Asia Student Finance Forum',
    category: 'Competition',
    deadline: '2027-01-12',
    mode: 'Online',
    location: 'Remote',
    description:
      'Submit a 3-statement model and 2-page investment memo on a listed consumer-tech company. Shortlisted teams present live to industry analysts.',
    eligibility: 'Commerce, Management, Economics, and Engineering students',
    relevantStreams: ['Commerce', 'Management', 'Engineering'],
    relevantSkills: ['Financial Modeling', 'Excel / Spreadsheets', 'Market Research', 'Business Storytelling'],
    url: 'https://corporatefinanceinstitute.com/',
    isDemoListing: true,
    bookmarked: false,
  },
  {
    id: 'opp-ux-workshop',
    title: 'Practical Field Research & Usability Testing Workshop (Sample)',
    organizer: 'Civic Design Commons',
    category: 'Workshop',
    deadline: '2026-12-15',
    mode: 'Online',
    location: 'Live Cohort Session',
    description:
      'Hands-on 3-hour workshop covering non-leading interview scripts, synthesis boards, and accessible microcopy for beginners.',
    eligibility: 'Open to all college students',
    relevantStreams: ['Arts & Humanities', 'Management', 'Interdisciplinary', 'Engineering'],
    relevantSkills: ['User Research', 'Qualitative Synthesis', 'UX Writing'],
    url: 'https://www.nngroup.com/',
    isDemoListing: true,
    bookmarked: false,
  },
  {
    id: 'opp-climate-scholarship',
    title: 'Young Policy & Sustainability Fellows Grant (Sample)',
    organizer: 'Future Earth Academic Network',
    category: 'Scholarship',
    deadline: '2027-01-25',
    mode: 'Online',
    location: 'Remote Fellowship + Stipend',
    description:
      'Micro-grants and mentorship for students conducting local climate, civic policy, or public health data research.',
    eligibility: '2nd year+ students across Science, Humanities, and Policy',
    relevantStreams: ['Science', 'Arts & Humanities', 'Interdisciplinary', 'Management'],
    relevantSkills: ['Policy Research', 'Statistics', 'Data Visualization', 'Qualitative Synthesis'],
    url: 'https://www.unesco.org/',
    isDemoListing: true,
    bookmarked: false,
  },
  {
    id: 'opp-career-summit',
    title: 'Interdisciplinary Emerging Talent Conference 2027 (Sample)',
    organizer: 'NextGen Builders Guild',
    category: 'Conference',
    deadline: '2027-02-05',
    mode: 'In-Person',
    location: 'Mumbai / Campus Partner Venues',
    description:
      'Student-led panels on transitioning from college projects into Data, Product, Finance, Policy, and Software roles.',
    eligibility: 'All undergraduate & master’s students',
    relevantStreams: ['Engineering', 'Management', 'Commerce', 'Arts & Humanities', 'Science', 'Interdisciplinary'],
    relevantSkills: ['Business Storytelling', 'Stakeholder Communication', 'Product Discovery'],
    url: 'https://mlh.io/',
    isDemoListing: true,
    bookmarked: false,
  },
];

export const DEMO_INTERNSHIPS: InternshipListing[] = [
  {
    id: 'job-data-intern',
    roleTitle: 'Business & Data Analytics Intern (Sample)',
    company: 'Veridian Commerce Labs',
    listingType: 'Internship',
    location: 'Bengaluru / Hybrid',
    stipendOrComp: 'INR 25,000 / month',
    category: 'Analytics & Data',
    suitableStreams: ['Engineering', 'Commerce', 'Science', 'Management', 'Interdisciplinary'],
    requiredSkills: ['SQL', 'Excel / Spreadsheets', 'Data Visualization', 'Business Storytelling'],
    description:
      'Partner with growth and operations managers to build cohort retention queries, clean funnel metrics, and present weekly insights.',
    applicationStatus: 'preparing',
    notes: 'Finish Cohort SQL task and attach Campus Analytics Dashboard to resume before applying.',
    interviewQuestions: [
      'Walk me through a messy dataset you analyzed and how you validated data quality.',
      'How would you diagnose a 15% drop in weekly active student signups?',
      'Write a SQL query to find the top 3 categories by conversion rate per month.',
    ],
    isDemoListing: true,
  },
  {
    id: 'job-apm-intern',
    roleTitle: 'Product & User Insights Intern (Sample)',
    company: 'Lumina EdTech',
    listingType: 'Internship',
    location: 'Remote',
    stipendOrComp: 'INR 22,000 / month',
    category: 'Product & Strategy',
    suitableStreams: ['Management', 'Arts & Humanities', 'Engineering', 'Interdisciplinary'],
    requiredSkills: ['User Research', 'Product Discovery', 'Wireframing', 'Metrics & Analytics'],
    description:
      'Interview student learners, map friction in weekly study plans, and help write feature specs alongside product mentors.',
    applicationStatus: 'saved',
    notes: '',
    interviewQuestions: [
      'Pick an app you use every week: what is one metric you would optimize and why?',
      'How do you decide what NOT to build when resources are constrained?',
      'Tell me about a time user feedback contradicted your initial assumption.',
    ],
    isDemoListing: true,
  },
  {
    id: 'job-finance-intern',
    roleTitle: 'Corporate Finance & FP&A Intern (Sample)',
    company: 'Crestline FinServe',
    listingType: 'Internship',
    location: 'Mumbai / Hybrid',
    stipendOrComp: 'INR 28,000 / month',
    category: 'Finance & Commerce',
    suitableStreams: ['Commerce', 'Management', 'Engineering'],
    requiredSkills: ['Financial Modeling', 'Excel / Spreadsheets', 'Accounting Fundamentals', 'Business Storytelling'],
    description:
      'Support monthly variance reporting, unit-economics tracking, and scenario modeling for B2B product lines.',
    applicationStatus: 'saved',
    notes: '',
    interviewQuestions: [
      'If depreciation increases by 100, how do all three financial statements change?',
      'What unit economics metrics matter most for a subscription business?',
      'Describe an Excel analysis where you caught an assumption error.',
    ],
    isDemoListing: true,
  },
  {
    id: 'job-swe-intern',
    roleTitle: 'Frontend & AI Product Engineering Intern (Sample)',
    company: 'Arcadia Cloud Systems',
    listingType: 'Internship',
    location: 'Hyderabad / Remote',
    stipendOrComp: 'INR 35,000 / month',
    category: 'Software & Engineering',
    suitableStreams: ['Engineering', 'Science', 'Interdisciplinary'],
    requiredSkills: ['TypeScript / JavaScript', 'React & Frontend', 'APIs & Databases', 'Git & Testing'],
    description:
      'Build accessible React interfaces, integrate REST endpoints, and ship tested workflow improvements in two-week sprints.',
    applicationStatus: 'saved',
    notes: '',
    interviewQuestions: [
      'How do you manage shared client state cleanly without unnecessary re-renders?',
      'How do you design an API response and fallback when an upstream LLM call fails?',
      'Walk through a bug you debugged methodically from reproduction to fix.',
    ],
    isDemoListing: true,
  },
  {
    id: 'job-research-fellow',
    roleTitle: 'Policy, ESG & Qualitative Research Fellow (Sample)',
    company: 'CivicBridge Impact Foundation',
    listingType: 'Fellowship',
    location: 'New Delhi / Remote',
    stipendOrComp: 'INR 20,000 / month',
    category: 'Policy & Sustainability',
    suitableStreams: ['Arts & Humanities', 'Science', 'Commerce', 'Management', 'Interdisciplinary'],
    requiredSkills: ['Policy Research', 'Qualitative Synthesis', 'Data Visualization', 'Stakeholder Communication'],
    description:
      'Synthesize field interviews and public datasets into clear policy briefs on workforce readiness and green campus transitions.',
    applicationStatus: 'saved',
    notes: '',
    interviewQuestions: [
      'How do you combine qualitative interview quotes with quantitative statistics persuasively?',
      'Summarize a complex policy issue in under 90 seconds for a busy decision-maker.',
      'How do you guard against confirmation bias during desk research?',
    ],
    isDemoListing: true,
  },
];

export interface StreamExplorerOption {
  id: string;
  streamName: string;
  mappedStream: AcademicStream;
  forStage: string;
  coreSubjects: string[];
  leadsToCareers: string[];
  nextMilestones: string[];
  summary: string;
}

export const STREAM_EXPLORER_PATHS: StreamExplorerOption[] = [
  {
    id: 'stream-mpc',
    streamName: 'Science (MPC — Math, Physics, Computer Science)',
    mappedStream: 'Engineering',
    forStage: 'After Class 10 / Intermediate',
    coreSubjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
    leadsToCareers: ['Software & AI Application Engineer', 'Data & Decision Analyst', 'Associate Product Manager'],
    nextMilestones: [
      'Explore logic puzzles & introductory Python or web projects',
      'Compare B.Tech / B.Sc Data Science / Integrated Dual Degrees',
    ],
    summary: 'Ideal if you enjoy analytical problem-solving, technology, quantitative reasoning, and building systems.',
  },
  {
    id: 'stream-bipc',
    streamName: 'Science (BiPC — Biology, Biotech & Life Sciences)',
    mappedStream: 'Science',
    forStage: 'After Class 10 / Intermediate',
    coreSubjects: ['Biology', 'Chemistry', 'Biotechnology', 'Statistics'],
    leadsToCareers: ['Scientific & Biotech Data Associate', 'Policy, ESG & Impact Analyst', 'Data & Decision Analyst'],
    nextMilestones: [
      'Explore healthcare informatics, clinical research, or environmental data',
      'Build comfort with applied statistics & experimental design',
    ],
    summary: 'Opens medicine, biotechnology, environmental science, and computational health research.',
  },
  {
    id: 'stream-commerce',
    streamName: 'Commerce & Economics (Accountancy, Business, Math/Stats)',
    mappedStream: 'Commerce',
    forStage: 'After Class 10 / Intermediate',
    coreSubjects: ['Accountancy', 'Economics', 'Business Studies', 'Applied Mathematics'],
    leadsToCareers: ['Financial & Valuation Analyst', 'Data & Decision Analyst', 'Strategy & Management Consultant'],
    nextMilestones: [
      'Keep Applied Math or Statistics alongside Commerce for analytics/FinTech flexibility',
      'Practice spreadsheet modeling and business case teardowns',
    ],
    summary: 'Best for students curious about markets, finance, business strategy, and quantitative decision-making.',
  },
  {
    id: 'stream-arts',
    streamName: 'Arts, Humanities & Design (Psychology, Policy, Media)',
    mappedStream: 'Arts & Humanities',
    forStage: 'After Class 10 / Intermediate',
    coreSubjects: ['Psychology', 'Political Science / Economics', 'Sociology', 'Design & Media'],
    leadsToCareers: ['UX Researcher & Content Strategist', 'Policy, ESG & Impact Analyst', 'Associate Product Manager'],
    nextMilestones: [
      'Conduct a mini user-interview or civic survey study in your school/community',
      'Combine strong writing with visual wireframing or data storytelling',
    ],
    summary: 'Perfect if you love understanding human behavior, communication, design, society, and public policy.',
  },
];

export interface AptitudeQuestion {
  id: string;
  question: string;
  options: Array<{
    label: string;
    trait: 'Analytical' | 'Builder' | 'Communicator' | 'Strategist' | 'Investigator';
  }>;
}

export const APTITUDE_QUESTIONS: AptitudeQuestion[] = [
  {
    id: 'apt-1',
    question: 'When a school event or project goes wrong, what do you naturally do first?',
    options: [
      { label: 'Look at numbers, schedules, or patterns to find the bottleneck', trait: 'Analytical' },
      { label: 'Jump in to build a quick tool, prototype, or checklist fix', trait: 'Builder' },
      { label: 'Talk to teammates & participants to understand how they feel', trait: 'Communicator' },
      { label: 'Step back, re-prioritize the plan, and assign clear owners', trait: 'Strategist' },
    ],
  },
  {
    id: 'apt-2',
    question: 'Which kind of homework or weekend activity feels most energizing?',
    options: [
      { label: 'Solving math puzzles, spreadsheets, or spotting hidden trends', trait: 'Analytical' },
      { label: 'Designing/coding an app, circuit, or interactive visual', trait: 'Builder' },
      { label: 'Writing stories, debating ideas, or interviewing people', trait: 'Communicator' },
      { label: 'Researching science, health, climate, or how society works', trait: 'Investigator' },
    ],
  },
  {
    id: 'apt-3',
    question: 'In a 4-person competition team, which role would you pick?',
    options: [
      { label: 'Research & Data Lead — verify facts, metrics, and charts', trait: 'Analytical' },
      { label: 'Product / Tech Builder — turn the idea into a working demo', trait: 'Builder' },
      { label: 'Pitch & Design Lead — craft the story and user experience', trait: 'Communicator' },
      { label: 'Team Captain & Strategist — define the problem and scope', trait: 'Strategist' },
    ],
  },
  {
    id: 'apt-4',
    question: 'What kind of impact excites you most in a future career?',
    options: [
      { label: 'Helping organizations make smarter decisions using evidence', trait: 'Analytical' },
      { label: 'Creating digital products or engineering solutions people use daily', trait: 'Builder' },
      { label: 'Shaping policy, science, or sustainable real-world change', trait: 'Investigator' },
      { label: 'Leading teams, launching ventures, or advising businesses', trait: 'Strategist' },
    ],
  },
  {
    id: 'apt-5',
    question: 'How do you prefer learning something unfamiliar?',
    options: [
      { label: 'Practice with real datasets, examples, and step-by-step logic', trait: 'Analytical' },
      { label: 'Tinker hands-on and build something small immediately', trait: 'Builder' },
      { label: 'Discuss concepts with others and summarize in plain language', trait: 'Communicator' },
      { label: 'Read deeply, run experiments, and question assumptions', trait: 'Investigator' },
    ],
  },
];

export function buildDefaultRecommendations(): CareerRecommendation[] {
  return CAREER_BLUEPRINTS.map((bp, idx) => ({
    id: `rec-${idx + 1}`,
    title: bp.title,
    category: bp.category,
    matchScore: 70,
    description: bp.description,
    requiredSkills: bp.requiredSkills,
    typicalResponsibilities: bp.typicalResponsibilities,
    learningPath: bp.learningPath,
    fitReason: 'Matches your interdisciplinary background and skill growth trajectory.',
    suitableStreams: bp.suitableStreams,
    isSaved: idx < 2,
  }));
}
