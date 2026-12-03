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
  };
}
