import {
  DEMO_INTERNSHIPS,
  DEMO_OPPORTUNITIES,
  PROJECT_TEMPLATES,
} from './careerCatalog';
import {
  buildTailoredResources,
  recomputeRecommendations,
} from '../lib/careerEngine';
import { CareerOSState, CareerGoal, StudentProfile, StudentSkill } from '../types/career';

const DEMO_PROFILE: StudentProfile = {
  id: 'demo-student-ananya',
  email: 'ananya.sharma@campus-demo.edu',
  fullName: 'Ananya Sharma',
  educationStage: 'Undergraduate',
  college: 'National Institute of Interdisciplinary Studies',
  degree: 'B.Com (Honours) / Minor in Data Analytics',
  academicStream: 'Commerce',
  branch: 'Finance & Business Analytics',
  currentYear: '3rd Year',
  experienceLevel: 'Intermediate',
  preferredIndustries: ['FinTech', 'Consumer Tech', 'Consulting'],
  weeklyLearningHours: 10,
  githubUsername: 'ananya-analytics-demo',
  linkedinUrl: 'https://linkedin.com/in/ananya-sharma-demo',
  portfolioHeadline: '3rd-Year Commerce & Analytics Student | SQL, Spreadsheet Modeling & Decision Storytelling',
  onboardingCompleted: true,
  interests: ['Data Storytelling', 'Product Strategy', 'FinTech', 'User Behavior'],
  preferredCareerPaths: ['Data & Decision Analyst', 'Associate Product Manager'],
};

const DEMO_SKILLS: StudentSkill[] = [
  {
    id: 'sk-1',
    name: 'Excel / Spreadsheets',
    category: 'Analytical Tools',
    status: 'known',
    proficiency: 82,
    evidenceCount: 2,
    source: 'onboarding',
  },
  {
    id: 'sk-2',
    name: 'Business Storytelling',
    category: 'Communication',
    status: 'known',
    proficiency: 76,
    evidenceCount: 1,
    source: 'onboarding',
  },
  {
    id: 'sk-3',
    name: 'SQL',
    category: 'Data & Querying',
    status: 'in_progress',
    proficiency: 55,
    evidenceCount: 1,
    source: 'learning',
  },
  {
    id: 'sk-4',
    name: 'Data Visualization',
    category: 'Analytics',
    status: 'in_progress',
    proficiency: 48,
    evidenceCount: 1,
    source: 'project',
  },
  {
    id: 'sk-5',
    name: 'Statistics',
    category: 'Quantitative',
    status: 'known',
    proficiency: 68,
    evidenceCount: 1,
    source: 'onboarding',
  },
  {
    id: 'sk-6',
    name: 'Python or R',
    category: 'Programming',
    status: 'target',
    proficiency: 20,
    evidenceCount: 0,
    source: 'roadmap',
  },
];

const DEMO_GOAL: CareerGoal = {
  id: 'goal-primary',
  title: 'Data & Decision Analyst',
  category: 'Analytics & Data',
  targetTimeline: '3 months',
  isPrimary: true,
  rationale: 'Combines my Commerce analytical foundation with SQL and visual storytelling for high-impact internships.',
  requiredSkills: [
    'SQL',
    'Excel / Spreadsheets',
    'Data Visualization',
    'Python or R',
    'Business Storytelling',
    'Statistics',
  ],
};

export function createInitialDemoState(): CareerOSState {
  const recommendations = recomputeRecommendations(DEMO_PROFILE, DEMO_SKILLS, [
    'Data & Decision Analyst',
    'Associate Product Manager',
  ]);

  const resources = buildTailoredResources(DEMO_GOAL, DEMO_SKILLS).map((r) => {
    if (r.id === 'res-sqlbolt') {
      return { ...r, status: 'completed' as const, progressPercent: 100 };
    }
    if (r.id === 'res-mode-sql') {
      return { ...r, status: 'in_progress' as const, progressPercent: 60 };
    }
    if (r.id === 'res-excel-modeling') {
      return { ...r, status: 'completed' as const, progressPercent: 100 };
    }
    return r;
  });

  const projects = PROJECT_TEMPLATES.map((tpl, idx) => ({
    ...tpl,
    status: idx === 0 ? ('in_progress' as const) : ('recommended' as const),
  }));

  return {
    mode: 'demo',
    authenticated: true,
    profile: DEMO_PROFILE,
    skills: DEMO_SKILLS,
    careerGoal: DEMO_GOAL,
    careerRecommendations: recommendations,
    roadmap: {
      id: 'roadmap-demo',
      title: '3-Month Data & Decision Analyst Sprint',
      shortTermGoal: 'Master SQL window functions and finish the Campus Analytics Dashboard within 3 weeks.',
      longTermGoal: 'Land a Data or Business Analytics summer internship using portfolio proof.',
      timeframeWeeks: 12,
      tasks: [
        {
          id: 'task-1',
          weekNumber: 1,
          title: 'Complete Interactive SQL Fundamentals (SELECT, JOIN, GROUP BY)',
          description: 'Finish SQLBolt lessons 1–12 and verify query fluency.',
          taskType: 'learning',
          relatedSkill: 'SQL',
          status: 'completed',
          priority: 'high',
          estimatedHours: 4,
          completedAt: '2026-11-24T10:00:00Z',
        },
        {
          id: 'task-2',
          weekNumber: 2,
          title: 'Master SQL Window Functions & Cohort Retention Queries',
          description: 'Complete Mode Analytics intermediate SQL module for business funnel analysis.',
          taskType: 'learning',
          relatedSkill: 'SQL',
          status: 'in_progress',
          priority: 'high',
          estimatedHours: 5,
        },
        {
          id: 'task-3',
          weekNumber: 3,
          title: 'Finish Interactive Executive Dashboard View',
          description: 'Build the visualization layer and 1-page insight brief for Campus Placement Analytics.',
          taskType: 'project',
          relatedSkill: 'Data Visualization',
          status: 'pending',
          priority: 'high',
          estimatedHours: 6,
        },
        {
          id: 'task-4',
          weekNumber: 4,
          title: 'Start Python & Pandas Data Cleaning Foundations',
          description: 'Learn dataframe filtering, grouping, and CSV automation via Kaggle Learn.',
          taskType: 'learning',
          relatedSkill: 'Python or R',
          status: 'pending',
          priority: 'medium',
          estimatedHours: 6,
        },
        {
          id: 'task-5',
          weekNumber: 6,
          title: 'Translate Dashboard Project into Quantified Resume Bullets',
          description: 'Add problem-action-impact bullet points to Professional Identity.',
          taskType: 'career',
          relatedSkill: 'Business Storytelling',
          status: 'pending',
          priority: 'medium',
          estimatedHours: 2,
        },
        {
          id: 'task-6',
          weekNumber: 8,
          title: 'Complete 3 SQL & Case Interview Drills',
          description: 'Practice funnel drop-off diagnosis and cohort queries in Internships & Jobs.',
          taskType: 'milestone',
          relatedSkill: 'SQL',
          status: 'pending',
          priority: 'medium',
          estimatedHours: 4,
        },
      ],
    },
    learningResources: resources,
    projects,
    opportunities: DEMO_OPPORTUNITIES,
    internships: DEMO_INTERNSHIPS,
    identity: {
      headline: '3rd-Year Commerce & Analytics Student | SQL, Spreadsheets & Decision Insights',
      summaryBio:
        'B.Com (Hons) student specializing in Finance & Business Analytics with hands-on experience structuring messy campus datasets, building spreadsheet models, and translating quantitative trends into clear stakeholder recommendations.',
      elevatorPitch:
        "Hi, I'm Ananya, a 3rd-year Finance and Business Analytics student. I bridge business context with hands-on SQL and visualization—currently building a Campus Placement Readiness Dashboard to turn student skill data into actionable insights, and I'm looking for a Data or Business Analytics internship where I can contribute immediately.",
      experiences: [
        {
          id: 'exp-1',
          role: 'Student Research Coordinator',
          organization: 'Commerce & Analytics Society',
          duration: 'Aug 2025 – Present',
          bullets: [
            'Analyzed survey responses from 420+ students in Excel to prioritize 6 skill workshops based on demand gaps.',
            'Built automated weekly attendance and feedback tracker reducing manual reporting time by 4 hours/week.',
          ],
        },
      ],
      achievements: [
        {
          id: 'ach-1',
          title: 'Top 10 Finalist — Campus Case & Data Sprint',
          issuer: 'University Consulting Guild',
          date: 'Oct 2026',
          description: 'Presented cohort retention model and pricing recommendation across 45 competing student teams.',
        },
      ],
      portfolioNotes: 'Focus showcase on business impact first, then SQL methodology and chart clarity.',
      linkedinChecklist: [
        {
          id: 'li-1',
          label: 'Align headline with target role + 2 core skills',
          tip: 'Include "Data & Decision Analytics" and "SQL / Excel" rather than just "Student at..."',
          completed: true,
        },
        {
          id: 'li-2',
          label: 'Pin your flagship analytics project in Featured section',
          tip: 'Attach a visual screenshot + 2-sentence problem/outcome summary.',
          completed: false,
        },
        {
          id: 'li-3',
          label: 'Rewrite About section with clear 3-sentence career narrative',
          tip: 'Connect your academic stream, hands-on proof, and internship availability.',
          completed: true,
        },
        {
          id: 'li-4',
          label: 'Add quantified metrics to at least 2 experience bullets',
          tip: 'Use sample sizes, hours saved, or percentage improvements.',
          completed: false,
        },
      ],
      resumeSuggestions: [
        'Move your Campus Placement Analytics Dashboard above coursework once Milestone 4 is finished.',
        'Add SQL window functions and cohort analysis explicitly under Technical & Analytical Skills.',
        'Quantify the business outcome of your Commerce Society survey analysis.',
      ],
    },
    messages: [
      {
        id: 'msg-welcome',
        role: 'assistant',
        content:
          "Hi Ananya! I'm connected to your CareerOS profile — your Commerce & Analytics background, your 3-month Data & Decision Analyst goal, your active SQL & Data Visualization progress, and your Campus Placement Dashboard project.\n\nAsk me anything like \"What should I learn next?\", \"Am I ready for internships?\", or \"I want to explore Associate Product Manager\" and I can propose direct updates to your workspace.",
        timestamp: new Date().toISOString(),
        isDemoResponse: true,
      },
    ],
    activeDemoPersonaId: 'ananya',
  };
}

export interface DemoPersonaSummary {
  id: string;
  label: string;
  stageTag: string;
  subtitle: string;
}

export const DEMO_PERSONAS: DemoPersonaSummary[] = [
  {
    id: 'ananya',
    label: 'Ananya Sharma',
    stageTag: '3rd-Year Commerce',
    subtitle: 'Commerce & Analytics → Data Analyst',
  },
  {
    id: 'aarav-class10',
    label: 'Aarav Kulkarni',
    stageTag: 'Class 10 Explorer',
    subtitle: 'After Class 10 → Choosing Stream & Path',
  },
  {
    id: 'rohan-eng',
    label: 'Rohan Iyer',
    stageTag: '2nd-Year Engineering',
    subtitle: 'CS Undergrad → Software & AI Engineer',
  },
];

export function createDemoStateForPersona(personaId: string): CareerOSState {
  if (personaId === 'aarav-class10') {
    const profile: StudentProfile = {
      id: 'demo-student-aarav',
      email: 'aarav.kulkarni@school-demo.edu',
      fullName: 'Aarav Kulkarni',
      educationStage: 'Class 10',
      college: 'Kendriya Vidyalaya / Secondary School',
      degree: 'Class 10 Boards (Choosing Class 11–12 Stream)',
      academicStream: 'Undecided / Exploring',
      branch: 'Exploring Science, Commerce & Design',
      currentYear: 'Class 10',
      experienceLevel: 'Exploring',
      preferredIndustries: ['Technology & SaaS', 'EdTech & Media', 'Design'],
      weeklyLearningHours: 6,
      githubUsername: '',
      linkedinUrl: '',
      portfolioHeadline: 'Class 10 Explorer | Curious about Product Design, Logic Puzzles & Impact',
      onboardingCompleted: true,
      interests: ['User Psychology', 'Product Strategy', 'Data Storytelling', 'Design'],
      preferredCareerPaths: ['Associate Product Manager', 'UX Researcher & Content Strategist'],
    };

    const skills: StudentSkill[] = [
      {
        id: 'sk-a1',
        name: 'Product Discovery',
        category: 'Curiosity',
        status: 'in_progress',
        proficiency: 40,
        evidenceCount: 0,
        source: 'onboarding',
      },
      {
        id: 'sk-a2',
        name: 'User Research',
        category: 'Human Insights',
        status: 'in_progress',
        proficiency: 45,
        evidenceCount: 1,
        source: 'onboarding',
      },
      {
        id: 'sk-a3',
        name: 'Wireframing',
        category: 'Design',
        status: 'target',
        proficiency: 25,
        evidenceCount: 0,
        source: 'roadmap',
      },
    ];

    const goal: CareerGoal = {
      id: 'goal-aarav',
      title: 'Associate Product Manager',
      category: 'Product & Strategy',
      targetTimeline: '6 months',
      isPrimary: true,
      rationale: 'Exploring whether Science (MPC) or Humanities + Math fits my love for solving user problems.',
      requiredSkills: ['User Research', 'Product Discovery', 'Metrics & Analytics', 'Wireframing', 'Stakeholder Communication', 'SQL'],
    };

    const recs = recomputeRecommendations(profile, skills, ['Associate Product Manager', 'UX Researcher & Content Strategist']);
    const resources = buildTailoredResources(goal, skills);
    const projects = PROJECT_TEMPLATES.map((tpl) => ({
      ...tpl,
      status: tpl.id === 'proj-product-teardown' ? ('in_progress' as const) : ('recommended' as const),
    }));

    return {
      mode: 'demo',
      activeDemoPersonaId: 'aarav-class10',
      authenticated: true,
      profile,
      skills,
      careerGoal: goal,
      careerRecommendations: recs,
      roadmap: {
        id: 'roadmap-aarav',
        title: 'Post-Class 10 Stream & Career Clarity Plan',
        shortTermGoal: 'Take the 5-Question Aptitude Quiz and compare Class 11–12 streams before subject selection.',
        longTermGoal: 'Build early design & problem-solving projects before entering college.',
        timeframeWeeks: 12,
        tasks: [
          {
            id: 'at-1',
            weekNumber: 1,
            title: 'Complete the CareerOS Stream & Aptitude Quiz in Discover',
            description: 'Compare Science (MPC), Commerce + Math, and Humanities + Design paths.',
            taskType: 'milestone',
            relatedSkill: 'Product Discovery',
            status: 'in_progress',
            priority: 'high',
            estimatedHours: 2,
          },
          {
            id: 'at-2',
            weekNumber: 2,
            title: 'Interview 5 Classmates About Study App Frustrations',
            description: 'Practice non-leading user interviews (works for any academic stream!).',
            taskType: 'project',
            relatedSkill: 'User Research',
            status: 'pending',
            priority: 'high',
            estimatedHours: 3,
          },
          {
            id: 'at-3',
            weekNumber: 4,
            title: 'Sketch 3 Improved Screens in Figma Learn',
            description: 'Learn basic digital wireframing with free Figma interactive tutorials.',
            taskType: 'learning',
            relatedSkill: 'Wireframing',
            status: 'pending',
            priority: 'medium',
            estimatedHours: 4,
          },
        ],
      },
      learningResources: resources,
      projects,
      opportunities: DEMO_OPPORTUNITIES,
      internships: DEMO_INTERNSHIPS,
      identity: {
        headline: 'Class 10 Student | Exploring Stream Selection, Design & Product Thinking',
        summaryBio: 'Curious Class 10 student exploring how technology, human psychology, and business intersect before choosing Class 11–12 subjects.',
        elevatorPitch: 'Hi, I am Aarav, a Class 10 student building small usability teardowns and exploring Product & Design pathways.',
        experiences: [],
        achievements: [
          {
            id: 'ach-aarav-1',
            title: 'School Science & Innovation Exhibition Presenter',
            issuer: 'Secondary School STEM Club',
            date: 'Sep 2026',
            description: 'Designed a campus timetable improvement survey across 120 students.',
          },
        ],
        portfolioNotes: 'Focus on curiosity, small real-world observations, and stream clarity.',
        linkedinChecklist: [
          { id: 'li-a1', label: 'Document 1 mini school problem-solving project', tip: 'Keep a clear summary of what you observed and improved.', completed: true },
          { id: 'li-a2', label: 'Finalize Class 11–12 stream subjects', tip: 'Use Discover → Stream Explorer to compare subject combinations.', completed: false },
        ],
        resumeSuggestions: [
          'Use the Stream Explorer in Discover to compare Science (MPC) vs Commerce + Math vs Humanities.',
          'Complete Milestone 1 of your Student Onboarding Friction Audit project.',
        ],
      },
      messages: [
        {
          id: 'msg-aarav-welcome',
          role: 'assistant',
          content:
            "Hi Aarav! Finishing Class 10 can feel overwhelming when everyone pushes a single stream. I'm tracking your exploration across **Stream Selection**, **Product Discovery**, and **User Research**.\n\nTry the **5-Question Aptitude Quiz** on Discover or ask me: *\"Should I pick Science, Commerce, or Humanities after Class 10?\"*",
          timestamp: new Date().toISOString(),
          isDemoResponse: true,
        },
      ],
    };
  }

  if (personaId === 'rohan-eng') {
    const profile: StudentProfile = {
      id: 'demo-student-rohan',
      email: 'rohan.iyer@eng-demo.edu',
      fullName: 'Rohan Iyer',
      educationStage: 'Undergraduate',
      college: 'Institute of Engineering & Technology',
      degree: 'B.Tech Computer Science',
      academicStream: 'Engineering',
      branch: 'Computer Science & AI',
      currentYear: '2nd Year',
      experienceLevel: 'Intermediate',
      preferredIndustries: ['Technology & SaaS', 'AI Infrastructure'],
      weeklyLearningHours: 12,
      githubUsername: 'rohan-iyer-dev',
      linkedinUrl: 'https://linkedin.com/in/rohan-iyer-demo',
      portfolioHeadline: '2nd-Year CS Student | TypeScript, React & Full-Stack AI Applications',
      onboardingCompleted: true,
      interests: ['Software Building', 'AI Systems', 'Developer Tools'],
      preferredCareerPaths: ['Software & AI Application Engineer', 'Associate Product Manager'],
    };

    const skills: StudentSkill[] = [
      { id: 'sk-r1', name: 'TypeScript / JavaScript', category: 'Languages', status: 'known', proficiency: 80, evidenceCount: 2, source: 'onboarding' },
      { id: 'sk-r2', name: 'React & Frontend', category: 'Frontend', status: 'in_progress', proficiency: 65, evidenceCount: 1, source: 'project' },
      { id: 'sk-r3', name: 'APIs & Databases', category: 'Backend', status: 'in_progress', proficiency: 50, evidenceCount: 1, source: 'learning' },
      { id: 'sk-r4', name: 'Git & Testing', category: 'Engineering', status: 'known', proficiency: 72, evidenceCount: 1, source: 'onboarding' },
      { id: 'sk-r5', name: 'AI Integration', category: 'AI', status: 'target', proficiency: 30, evidenceCount: 0, source: 'roadmap' },
    ];

    const goal: CareerGoal = {
      id: 'goal-rohan',
      title: 'Software & AI Application Engineer',
      category: 'Software & Engineering',
      targetTimeline: '3 months',
      isPrimary: true,
      rationale: 'Preparing for summer full-stack & AI product engineering internships.',
      requiredSkills: ['TypeScript / JavaScript', 'React & Frontend', 'APIs & Databases', 'Git & Testing', 'Problem Solving', 'AI Integration'],
    };

    const recs = recomputeRecommendations(profile, skills, ['Software & AI Application Engineer']);
    const resources = buildTailoredResources(goal, skills);
    const projects = PROJECT_TEMPLATES.map((tpl) => ({
      ...tpl,
      status: tpl.id === 'proj-ai-study-companion' ? ('in_progress' as const) : ('recommended' as const),
    }));

    return {
      mode: 'demo',
      activeDemoPersonaId: 'rohan-eng',
      authenticated: true,
      profile,
      skills,
      careerGoal: goal,
      careerRecommendations: recs,
      roadmap: {
        id: 'roadmap-rohan',
        title: '3-Month Software & AI Engineering Sprint',
        shortTermGoal: 'Ship Full-Stack Academic Workflow Tracker with typed API routes & unit tests.',
        longTermGoal: 'Convert full-stack portfolio into a summer engineering internship.',
        timeframeWeeks: 12,
        tasks: [
          { id: 'rt-r1', weekNumber: 1, title: 'Design Normalized Schema & TypeScript Contracts', description: 'Complete Milestone 1 in Build & Showcase.', taskType: 'project', relatedSkill: 'APIs & Databases', status: 'in_progress', priority: 'high', estimatedHours: 5 },
          { id: 'rt-r2', weekNumber: 2, title: 'Deepen React State & Performance Patterns', description: 'Work through React.dev interactive docs.', taskType: 'learning', relatedSkill: 'React & Frontend', status: 'pending', priority: 'high', estimatedHours: 6 },
          { id: 'rt-r3', weekNumber: 4, title: 'Add Server-Side Structured Gemini API Route', description: 'Practice schema validation and safe fallback patterns.', taskType: 'project', relatedSkill: 'AI Integration', status: 'pending', priority: 'medium', estimatedHours: 5 },
        ],
      },
      learningResources: resources,
      projects,
      opportunities: DEMO_OPPORTUNITIES,
      internships: DEMO_INTERNSHIPS,
      identity: {
        headline: '2nd-Year B.Tech CS | TypeScript, React & Tested Full-Stack Web Apps',
        summaryBio: 'Computer Science sophomore building reliable React + TypeScript interfaces and structured AI API workflows.',
        elevatorPitch: "Hi, I'm Rohan, a 2nd-year CS student building tested full-stack TypeScript web apps and seeking a summer product engineering internship.",
        experiences: [],
        achievements: [
          { id: 'ach-r1', title: 'Campus Hackathon Top 5 Prototype', issuer: 'IEEE Student Chapter', date: 'Oct 2026', description: 'Shipped a collaborative study planner in 36 hours.' },
        ],
        portfolioNotes: 'Emphasize architecture clarity, test coverage, and live deployed links.',
        linkedinChecklist: [
          { id: 'li-r1', label: 'Pin deployed GitHub repo with architecture README', tip: 'Include screenshots and setup steps.', completed: true },
          { id: 'li-r2', label: 'Practice 2 system & debugging interview drills', tip: 'Use Internships & Jobs → AI Interview Evaluator.', completed: false },
        ],
        resumeSuggestions: [
          'Highlight TypeScript strictness, database schema design, and graceful AI error handling.',
        ],
      },
      messages: [
        {
          id: 'msg-rohan-welcome',
          role: 'assistant',
          content: "Hey Rohan! Your TypeScript & Git fundamentals are strong — closing **APIs & Databases** and **AI Integration** in your flagship project will maximize your match for Software & AI Engineering internships.",
          timestamp: new Date().toISOString(),
          isDemoResponse: true,
        },
      ],
    };
  }

  return createInitialDemoState();
}
