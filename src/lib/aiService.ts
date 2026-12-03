import {
  computeCareerDNA,
  computeCareerGapRadar,
  computeDailyPriorities,
} from './careerEngine';
import {
  AgentMessage,
  CareerOSState,
  InterviewEvaluation,
  ProposedAgentAction,
} from '../types/career';

export type AIActionType =
  | 'career_discover'
  | 'career_dna'
  | 'roadmap_generate'
  | 'skill_gap'
  | 'project_suggest'
  | 'resume_assist'
  | 'interview_prep'
  | 'career_agent';

export interface AIResult<T> {
  data: T;
  isDemoResponse: boolean;
  error?: string;
}

/**
 * Strips unnecessary sensitive identifiers (like exact email) before sending context to Gemini.
 */
function buildSafeStudentContext(state: CareerOSState) {
  const dna = computeCareerDNA(state);
  const radar = computeCareerGapRadar(state);

  return {
    firstName: state.profile.fullName.split(' ')[0] || 'Student',
    academicStream: state.profile.academicStream,
    degree: state.profile.degree,
    branch: state.profile.branch,
    currentYear: state.profile.currentYear,
    experienceLevel: state.profile.experienceLevel,
    weeklyLearningHours: state.profile.weeklyLearningHours,
    interests: state.profile.interests,
    preferredIndustries: state.profile.preferredIndustries,
    careerGoal: {
      title: state.careerGoal.title,
      category: state.careerGoal.category,
      targetTimeline: state.careerGoal.targetTimeline,
      requiredSkills: state.careerGoal.requiredSkills,
    },
    skills: state.skills.map((s) => ({
      name: s.name,
      status: s.status,
      proficiency: s.proficiency,
    })),
    careerDNA: {
      overallScore: dna.overallScore,
      readinessLabel: dna.readinessLabel,
      strengths: dna.strengths,
      focusAreas: dna.focusAreas,
    },
    missingSkills: radar.missingSkills,
    roadmapProgress: {
      completed: state.roadmap.tasks.filter((t) => t.status === 'completed').length,
      total: state.roadmap.tasks.length,
      nextPending: state.roadmap.tasks
        .filter((t) => t.status !== 'completed')
        .slice(0, 3)
        .map((t) => ({ week: t.weekNumber, title: t.title, skill: t.relatedSkill })),
    },
    projects: state.projects.map((p) => ({
      title: p.title,
      status: p.status,
      completedMilestones: p.milestones.filter((m) => m.completed).length,
      totalMilestones: p.milestones.length,
    })),
    identitySummary: {
      hasHeadline: Boolean(state.identity.headline),
      achievementsCount: state.identity.achievements.length,
    },
  };
}

async function callServerAI<T>(
  action: AIActionType,
  state: CareerOSState,
  prompt?: string
): Promise<{ configured: boolean; data?: T; error?: string }> {
  try {
    const response = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action,
        context: buildSafeStudentContext(state),
        prompt,
      }),
    });

    if (!response.ok) {
      return { configured: true, error: `AI endpoint returned HTTP ${response.status}` };
    }

    const json = (await response.json()) as {
      configured?: boolean;
      data?: T;
      error?: string;
    };

    if (!json.configured) {
      return { configured: false };
    }
    if (json.error || !json.data) {
      return { configured: true, error: json.error || 'Malformed AI response' };
    }

    return { configured: true, data: json.data };
  } catch (err) {
    return {
      configured: false,
      error: err instanceof Error ? err.message : 'Network error calling AI route',
    };
  }
}

function buildDemoAgentResponse(
  prompt: string,
  state: CareerOSState
): { reply: string; proposedActions: ProposedAgentAction[] } {
  const q = prompt.toLowerCase();
  const dna = computeCareerDNA(state);
  const radar = computeCareerGapRadar(state);
  const priorities = computeDailyPriorities(state);
  const completedProjects = state.projects.filter((p) => p.status === 'completed');
  const activeProject = state.projects.find((p) => p.status === 'in_progress');
  const firstMissing = radar.missingSkills[0] || 'SQL';

  if (q.includes('class 10') || q.includes('stream') || q.includes('which subject')) {
    return {
      reply: `Choosing a stream after Class 10 shouldn't lock you into one rigid box — focus on **optionality**:\n\n• **Science (MPC):** Keeps Engineering, Data Science, Architecture, Finance, and Product all open.\n• **Commerce + Applied Math:** Great for Finance, Business Analytics, Economics, and Management.\n• **Arts / Humanities + Math or Design:** Ideal for UX Research, Law, Policy, Psychology, and Media.\n\nTake the **5-Question Aptitude Quiz** in **Discover** to match your natural problem-solving traits, or add a stream-exploration milestone to your roadmap!`,
      proposedActions: [
        {
          id: `act-${Date.now()}-stream`,
          type: 'add_roadmap_task',
          label: 'Add Stream Comparison Task',
          description: 'Adds a Week 1 milestone to compare Class 11–12 streams using Discover.',
          payload: {
            weekNumber: 1,
            title: 'Compare Top 2 Streams via CareerOS Stream Explorer & Aptitude Quiz',
            description: 'Review subject combinations and talk to 1 senior student from each stream.',
            taskType: 'milestone',
            relatedSkill: 'Product Discovery',
            priority: 'high',
            estimatedHours: 2,
          },
        },
      ],
    };
  }

  if (q.includes('data analyst')) {
    return {
      reply: `Based on your ${state.profile.academicStream} (${state.profile.branch || state.profile.degree}) background and ${state.profile.weeklyLearningHours} hrs/week capacity, a **Data & Decision Analyst** track is a strong fit.\n\n**Where you stand right now:**\n• Existing foundation: ${radar.existingSkills.map((s) => s.name).join(', ') || 'Core analytical coursework'}\n• Top gap to close: **${firstMissing}**\n• Current Career DNA heuristic: **${dna.overallScore}/100**\n\nI can switch your primary goal to **Data & Decision Analyst** (or refresh your roadmap) and add a targeted SQL & dashboarding milestone.`,
      proposedActions: [
        {
          id: `act-${Date.now()}-1`,
          type: 'switch_career_goal',
          label: 'Set Goal: Data & Decision Analyst',
          description: 'Updates Discover, Roadmap, Career Gap Radar, and Internship matching.',
          payload: { goalTitle: 'Data & Decision Analyst', timeline: '3 months' },
        },
        {
          id: `act-${Date.now()}-2`,
          type: 'add_roadmap_task',
          label: 'Add SQL Cohort Case Task',
          description: 'Adds a Week 2 high-priority SQL & dashboard case study milestone.',
          payload: {
            weekNumber: 2,
            title: 'Solve 5 Business SQL Aggregation & Join Queries',
            description: 'Practice realistic cohort and funnel queries using Mode SQL tutorial.',
            taskType: 'learning',
            relatedSkill: 'SQL',
            priority: 'high',
            estimatedHours: 4,
          },
        },
      ],
    };
  }

  if (q.includes('three months') || q.includes('3 months') || q.includes('prepare for internship')) {
    return {
      reply: `With a **3-month internship sprint** and **${state.profile.weeklyLearningHours} hrs/week** (~120 focused hours total), here is your highest-leverage plan for **${state.careerGoal.title}**:\n\n1. **Weeks 1–4 (Skill Proof):** Close **${radar.missingSkills.slice(0, 2).join(' & ') || 'core gaps'}** via Learn & Upskill.\n2. **Weeks 5–8 (Portfolio Flagship):** ${activeProject ? `Finish "${activeProject.title}"` : 'Complete 1 end-to-end portfolio project'} and link quantified impact in Professional Identity.\n3. **Weeks 9–12 (Applications & Mock Drills):** Practice role-specific questions in Internships & Jobs and target 5 high-match roles.\n\nWant me to add an Internship Mock Interview Sprint to Week 9 of your roadmap?`,
      proposedActions: [
        {
          id: `act-${Date.now()}-sprint`,
          type: 'add_roadmap_task',
          label: 'Add Week 9 Internship Mock Sprint',
          description: 'Adds a dedicated mock interview & resume calibration milestone.',
          payload: {
            weekNumber: 9,
            title: 'Run 3 Timed Role-Specific Mock Interviews',
            description: `Practice ${state.careerGoal.title} case & technical drills from Internships & Jobs.`,
            taskType: 'milestone',
            relatedSkill: radar.missingSkills[0] || state.careerGoal.requiredSkills[0] || '',
            priority: 'high',
            estimatedHours: 4,
          },
        },
      ],
    };
  }

  if (q.includes('completed my project') || q.includes('finished my project')) {
    const doneTitle = completedProjects[0]?.title || activeProject?.title || 'your project';
    return {
      reply: `Nice momentum! Once **${doneTitle}** is complete, don't leave it sitting in a folder—turn it into cross-module career leverage:\n\n1. **Mark it Completed in Build & Showcase** so your aligned skills gain verified evidence and your Career DNA score updates.\n2. **Promote it to Professional Identity** with a 2-bullet Problem → Action → Outcome summary.\n3. **Re-check Career Gap Radar** to pick your next missing skill (**${firstMissing}**).\n\nI can also refresh your Professional Identity headline to highlight your project proof.`,
      proposedActions: [
        {
          id: `act-${Date.now()}-headline`,
          type: 'update_resume_headline',
          label: 'Upgrade Professional Headline',
          description: `Aligns your headline with ${state.careerGoal.title} & portfolio project proof.`,
          payload: {
            headline: `${state.profile.currentYear} ${state.profile.academicStream} Student | ${state.careerGoal.title} Track • Portfolio & Analytical Problem Solving`,
          },
        },
      ],
    };
  }

  if (q.includes('suggest a project') || q.includes('project')) {
    const knownNames = state.skills
      .filter((s) => s.status === 'known' || s.status === 'completed')
      .map((s) => s.name)
      .slice(0, 3);
    return {
      reply: `Based on your current skills (${knownNames.join(', ') || state.profile.academicStream}) and your target goal (**${state.careerGoal.title}**), I recommend building a **Goal-Aligned Decision Case Study** that stretches **${firstMissing}** without overwhelming your weekly ${state.profile.weeklyLearningHours}h schedule.\n\nClick below to add this custom project directly to **Build & Showcase**.`,
      proposedActions: [
        {
          id: `act-${Date.now()}-proj`,
          type: 'add_project',
          label: `Add Project: ${state.careerGoal.title} Field Study`,
          description: `Creates a 4-milestone project building ${firstMissing} + ${knownNames[0] || 'Communication'}.`,
          payload: {
            title: `${state.careerGoal.title} Real-World Insights Portfolio Case`,
            summary: `Apply ${knownNames[0] || 'your core strengths'} alongside ${firstMissing} to analyze a real student or industry problem and publish an executive brief.`,
            difficulty: 'Intermediate',
            toolsAndTech: [firstMissing, ...(knownNames.slice(0, 2))],
            alignedSkills: [firstMissing, ...(knownNames.slice(0, 1))],
          },
        },
      ],
    };
  }

  if (q.includes('ready for internship') || q.includes('am i ready')) {
    const pendingHigh = state.roadmap.tasks.filter(
      (t) => t.status !== 'completed' && t.priority === 'high'
    ).length;
    return {
      reply: `Honest assessment based on your CareerOS workspace:\n\n• **Career DNA Heuristic:** ${dna.overallScore}/100 (${dna.readinessLabel})\n• **Strongest Dimensions:** ${dna.strengths.join(' & ')}\n• **Main Bottlenecks:** ${dna.focusAreas.join(' & ')}\n• **Unclosed Gaps for ${state.careerGoal.title}:** ${radar.missingSkills.join(', ') || 'None — ready to showcase!'}\n\n**Verdict:** ${
        dna.overallScore >= 70
          ? 'You are competitive to start applying now while polishing interview drills.'
          : `You are close, but completing ${pendingHigh} high-priority roadmap milestone(s) and finishing 1 showcase project first will noticeably improve callback odds.`
      }`,
      proposedActions: radar.missingSkills[0]
        ? [
            {
              id: `act-${Date.now()}-skill`,
              type: 'add_target_skill',
              label: `Prioritize Skill: ${radar.missingSkills[0]}`,
              description: 'Marks this gap as active in-progress in Learn & Upskill.',
              payload: { skillName: radar.missingSkills[0] },
            },
          ]
        : [],
    };
  }

  // Default contextual response ("What should I learn next?" or general guidance)
  const topAction = priorities[0];
  return {
    reply: `Here is your personalized snapshot for **${state.careerGoal.title}** (${state.profile.academicStream} track):\n\n• **Top Focus Today:** ${topAction ? topAction.title : 'Complete your next roadmap milestone'}\n• **Skill Gap Priority:** ${radar.missingSkills.length ? `Bridge **${radar.missingSkills[0]}** next` : 'All core target skills are active or mastered!'}\n• **Career DNA Score:** ${dna.overallScore}/100\n\nWould you like me to add a focused learning task for **${firstMissing}** to your roadmap?`,
    proposedActions: [
      {
        id: `act-${Date.now()}-next`,
        type: 'add_roadmap_task',
        label: `Add Roadmap Task: Practice ${firstMissing}`,
        description: `Adds a 3-hour Week 2 focused exercise for ${firstMissing}.`,
        payload: {
          weekNumber: 2,
          title: `Complete Guided Practice in ${firstMissing}`,
          description: `Work through a curated resource in Learn & Upskill to move ${firstMissing} toward completion.`,
          taskType: 'learning',
          relatedSkill: firstMissing,
          priority: 'high',
          estimatedHours: 3,
        },
      },
    ],
  };
}

export async function askCareerAgent(
  prompt: string,
  state: CareerOSState
): Promise<AIResult<AgentMessage>> {
  const serverRes = await callServerAI<{
    reply: string;
    proposedActions?: Array<{
      type: ProposedAgentAction['type'];
      label: string;
      description: string;
      payload: Record<string, unknown>;
    }>;
  }>('career_agent', state, prompt);

  if (serverRes.configured && serverRes.data?.reply) {
    return {
      isDemoResponse: false,
      data: {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: serverRes.data.reply,
        timestamp: new Date().toISOString(),
        proposedActions: (serverRes.data.proposedActions || []).map((a, idx) => ({
          ...a,
          id: `ai-act-${Date.now()}-${idx}`,
        })),
        isDemoResponse: false,
      },
    };
  }

  const demo = buildDemoAgentResponse(prompt, state);
  return {
    isDemoResponse: true,
    error: serverRes.error,
    data: {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content: demo.reply,
      timestamp: new Date().toISOString(),
      proposedActions: demo.proposedActions,
      isDemoResponse: true,
    },
  };
}

export async function generateResumeImprovement(state: CareerOSState): Promise<
  AIResult<{
    headline: string;
    summaryBio: string;
    elevatorPitch: string;
    resumeSuggestions: string[];
  }>
> {
  const serverRes = await callServerAI<{
    headline: string;
    summaryBio: string;
    elevatorPitch: string;
    resumeSuggestions: string[];
  }>('resume_assist', state, `Tailor professional identity for ${state.careerGoal.title}`);

  if (serverRes.configured && serverRes.data?.headline) {
    return { data: serverRes.data, isDemoResponse: false };
  }

  const topSkills = state.skills
    .filter((s) => s.status === 'known' || s.status === 'completed')
    .map((s) => s.name)
    .slice(0, 3);
  const completedProj = state.projects.find((p) => p.status === 'completed');

  return {
    isDemoResponse: true,
    error: serverRes.error,
    data: {
      headline: `${state.profile.currentYear} ${state.profile.academicStream} Student | Aspiring ${state.careerGoal.title} • ${topSkills.join(' & ') || 'Analytical Problem Solving'}`,
      summaryBio: `${state.profile.degree || state.profile.academicStream} student at ${state.profile.college || 'university'} building practical proof for ${state.careerGoal.title} roles. Combines strengths in ${topSkills.join(', ') || 'research and structured analysis'}${completedProj ? ` demonstrated through "${completedProj.title}"` : ''}.`,
      elevatorPitch: `Hi, I'm ${state.profile.fullName.split(' ')[0]}, a ${state.profile.currentYear} ${state.profile.branch || state.profile.academicStream} student targeting ${state.careerGoal.title} internships. I've been applying ${topSkills.slice(0, 2).join(' and ') || 'analytical frameworks'} in hands-on projects${completedProj ? ` like ${completedProj.title}` : ''}, and I'm excited to contribute structured problem-solving to a fast-moving team.`,
      resumeSuggestions: [
        `Lead your Skills section with "${state.careerGoal.requiredSkills.slice(0, 4).join(', ')}" matching your target role.`,
        completedProj
          ? `Feature "${completedProj.title}" prominently with 2 quantified Problem → Action → Result bullets.`
          : `Complete an active project in Build & Showcase so your resume shows applied proof, not only coursework.`,
        `Align your LinkedIn headline and About summary with "${state.careerGoal.title}" keywords.`,
      ],
    },
  };
}

export async function evaluateInterviewAnswer(
  roleTitle: string,
  company: string,
  question: string,
  answer: string,
  state: CareerOSState
): Promise<AIResult<InterviewEvaluation>> {
  const prompt = JSON.stringify({
    roleTitle,
    company,
    question,
    studentAnswer: answer,
    instruction:
      'Score the student answer from 1 to 10 for clarity, role relevance, and concrete evidence. Return strengths, missingSignal, improvedAnswer, and feedback.',
  });

  const serverRes = await callServerAI<InterviewEvaluation>('interview_prep', state, prompt);
  if (serverRes.configured && serverRes.data && typeof serverRes.data.score === 'number') {
    return { data: serverRes.data, isDemoResponse: false };
  }

  const wordCount = answer.trim().split(/\s+/).filter(Boolean).length;
  const hasMetric = /\d+|%|hours|week|students|users|impact/i.test(answer);
  const score = Math.min(9, Math.max(4, (wordCount >= 35 ? 6 : 4) + (hasMetric ? 2 : 0)));

  return {
    isDemoResponse: true,
    error: serverRes.error,
    data: {
      score,
      strengths: [
        wordCount >= 25
          ? 'Clear narrative structure addressing the prompt directly.'
          : 'Concise initial framing — good starting point to expand with specifics.',
        hasMetric
          ? 'Includes concrete numbers or measurable impact.'
          : `Connects to your ${state.profile.academicStream} background.`,
      ],
      missingSignal: [
        !hasMetric
          ? 'Add at least one quantified result (e.g., dataset size, time saved, or % change).'
          : 'Explicitly tie your action back to the business or user outcome.',
        `Mention one specific tool or method relevant to ${roleTitle} (e.g., ${state.careerGoal.requiredSkills.slice(0, 2).join(', ')}).`,
      ],
      improvedAnswer: `In my ${state.profile.branch || state.profile.academicStream} work for ${state.projects[0]?.title || 'a recent project'}, I approached this by first clarifying the core metric, cleaning the underlying inputs using ${state.skills[0]?.name || 'structured analysis'}, and validating the output with stakeholders. As a result, we turned raw data into a clear decision brief that directly supports what ${company} looks for in a ${roleTitle}.`,
      feedback: `Good foundation (${score}/10). Use Situation → Action → Quantified Result to make your answer stand out for ${company}.`,
    },
  };
}
