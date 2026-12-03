import {
  CAREER_BLUEPRINTS,
  CURATED_LEARNING_RESOURCES,
} from '../data/careerCatalog';
import {
  AptitudeResult,
  AcademicStream,
  CareerDNA,
  CareerGapRadarData,
  CareerGoal,
  CareerOSState,
  CareerRecommendation,
  CareerRoadmap,
  DailyPriorityAction,
  InternshipListing,
  LearningResource,
  Opportunity,
  PivotSimulationResult,
  RoadmapTask,
  StudentProfile,
  StudentSkill,
} from '../types/career';

function normalizeSkill(name: string): string {
  return name.trim().toLowerCase();
}

export function skillsMatch(a: string, b: string): boolean {
  const na = normalizeSkill(a);
  const nb = normalizeSkill(b);
  return na === nb || na.includes(nb) || nb.includes(na);
}

export function computeCareerDNA(state: CareerOSState): CareerDNA {
  const required = state.careerGoal.requiredSkills.length
    ? state.careerGoal.requiredSkills
    : ['SQL', 'Data Visualization', 'Business Storytelling'];

  const masteredOrKnown = state.skills.filter(
    (s) => s.status === 'known' || s.status === 'completed'
  );
  const inProgress = state.skills.filter((s) => s.status === 'in_progress');

  // 1. Skill Coverage (0-100, weight 30%)
  let matchedPoints = 0;
  for (const req of required) {
    const knownMatch = masteredOrKnown.find((s) => skillsMatch(s.name, req));
    const progressMatch = inProgress.find((s) => skillsMatch(s.name, req));
    if (knownMatch) {
      matchedPoints += Math.max(0.75, knownMatch.proficiency / 100);
    } else if (progressMatch) {
      matchedPoints += 0.45;
    }
  }
  const skillCoverage = Math.min(
    100,
    Math.round((matchedPoints / Math.max(1, required.length)) * 100)
  );

  // 2. Learning Momentum (0-100, weight 20%)
  const activeOrDoneResources = state.learningResources.filter(
    (r) => r.status === 'completed' || r.status === 'in_progress'
  );
  const avgResourceProgress = activeOrDoneResources.length
    ? activeOrDoneResources.reduce((acc, r) => acc + r.progressPercent, 0) /
      activeOrDoneResources.length
    : 0;
  const hoursBonus = Math.min(25, Math.round((state.profile.weeklyLearningHours / 12) * 25));
  const learningMomentum = Math.min(
    100,
    Math.round(avgResourceProgress * 0.75 + hoursBonus)
  );

  // 3. Project Proof (0-100, weight 20%)
  const completedProjects = state.projects.filter((p) => p.status === 'completed').length;
  const inProgressProjects = state.projects.filter((p) => p.status === 'in_progress');
  const milestoneCompletion = inProgressProjects.reduce((acc, p) => {
    const done = p.milestones.filter((m) => m.completed).length;
    return acc + (p.milestones.length ? done / p.milestones.length : 0);
  }, 0);
  const projectProof = Math.min(
    100,
    Math.round(completedProjects * 45 + milestoneCompletion * 35 + (state.profile.githubUsername ? 10 : 0))
  );

  // 4. Roadmap Execution (0-100, weight 15%)
  const totalTasks = state.roadmap.tasks.length;
  const completedTasks = state.roadmap.tasks.filter((t) => t.status === 'completed').length;
  const inProgTasks = state.roadmap.tasks.filter((t) => t.status === 'in_progress').length;
  const roadmapExecution = totalTasks
    ? Math.min(100, Math.round(((completedTasks + inProgTasks * 0.4) / totalTasks) * 100))
    : 0;

  // 5. Professional Identity (0-100, weight 15%)
  let identityPoints = 0;
  if (state.identity.headline.trim().length > 10) identityPoints += 20;
  if (state.identity.summaryBio.trim().length > 30) identityPoints += 20;
  if (state.identity.elevatorPitch.trim().length > 30) identityPoints += 15;
  if (state.identity.experiences.length > 0) identityPoints += 15;
  if (state.identity.achievements.length > 0) identityPoints += 15;
  const linkedInDone = state.identity.linkedinChecklist.filter((i) => i.completed).length;
  const linkedInTotal = Math.max(1, state.identity.linkedinChecklist.length);
  identityPoints += Math.round((linkedInDone / linkedInTotal) * 15);
  const identityScore = Math.min(100, identityPoints);

  const overallScore = Math.round(
    skillCoverage * 0.3 +
      learningMomentum * 0.2 +
      projectProof * 0.2 +
      roadmapExecution * 0.15 +
      identityScore * 0.15
  );

  const dimensions = [
    {
      key: 'skill_coverage',
      label: 'Target Skill Coverage',
      score: skillCoverage,
      weight: 30,
      explanation: `${masteredOrKnown.length} mastered & ${inProgress.length} active skills mapped against ${required.length} core requirements for ${state.careerGoal.title}.`,
    },
    {
      key: 'learning_momentum',
      label: 'Learning Momentum',
      score: learningMomentum,
      weight: 20,
      explanation: `Calculated from ${activeOrDoneResources.length} active/completed resources and ${state.profile.weeklyLearningHours} hrs/week study cadence.`,
    },
    {
      key: 'project_proof',
      label: 'Applied Project Proof',
      score: projectProof,
      weight: 20,
      explanation: `${completedProjects} completed projects and ${inProgressProjects.length} active builds demonstrating hands-on evidence.`,
    },
    {
      key: 'roadmap_execution',
      label: 'Roadmap Execution',
      score: roadmapExecution,
      weight: 15,
      explanation: `${completedTasks} of ${totalTasks} personalized roadmap milestones completed.`,
    },
    {
      key: 'professional_identity',
      label: 'Professional Identity',
      score: identityScore,
      weight: 15,
      explanation: `Measures resume summary, elevator pitch, achievements, and LinkedIn checklist completion.`,
    },
  ];

  const sorted = [...dimensions].sort((a, b) => b.score - a.score);
  const strengths = sorted.slice(0, 2).map((d) => `${d.label} (${d.score}/100)`);
  const focusAreas = sorted
    .slice(-2)
    .reverse()
    .map((d) => `${d.label} (${d.score}/100)`);

  const readinessLabel =
    overallScore >= 80
      ? 'Internship-Ready Momentum'
      : overallScore >= 60
      ? 'Strong Builder Trajectory'
      : overallScore >= 40
      ? 'Foundation Taking Shape'
      : 'Early Exploration Phase';

  return {
    overallScore,
    dimensions,
    strengths,
    focusAreas,
    readinessLabel,
    methodologyNote:
      'Transparent heuristic: weighted sum of Skill Coverage (30%), Learning Momentum (20%), Project Proof (20%), Roadmap Execution (15%), and Professional Identity (15%). It reflects your recorded progress inside CareerOS, not an externally validated employability guarantee.',
  };
}

export function computeCareerGapRadar(state: CareerOSState): CareerGapRadarData {
  const required = state.careerGoal.requiredSkills.length
    ? state.careerGoal.requiredSkills
    : ['SQL', 'Data Visualization', 'Excel / Spreadsheets', 'Statistics', 'Business Storytelling', 'Python or R'];

  const existingSkills: StudentSkill[] = [];
  const inProgressSkills: StudentSkill[] = [];
  const missingSkills: string[] = [];

  const radarPoints = required.slice(0, 6).map((reqSkill) => {
    const found = state.skills.find((s) => skillsMatch(s.name, reqSkill));
    if (found && (found.status === 'known' || found.status === 'completed')) {
      existingSkills.push(found);
      return {
        axis: reqSkill.length > 16 ? `${reqSkill.slice(0, 15)}…` : reqSkill,
        current: Math.max(65, found.proficiency),
        target: 85,
      };
    }
    if (found && found.status === 'in_progress') {
      inProgressSkills.push(found);
      return {
        axis: reqSkill.length > 16 ? `${reqSkill.slice(0, 15)}…` : reqSkill,
        current: Math.max(35, found.proficiency),
        target: 85,
      };
    }
    missingSkills.push(reqSkill);
    return {
      axis: reqSkill.length > 16 ? `${reqSkill.slice(0, 15)}…` : reqSkill,
      current: 15,
      target: 85,
    };
  });

  const recommendedActions: string[] = [];
  if (missingSkills.length > 0) {
    recommendedActions.push(
      `Start learning "${missingSkills[0]}" in Learn & Upskill to close your primary skill gap.`
    );
  }
  if (inProgressSkills.length > 0) {
    recommendedActions.push(
      `Complete your active milestone for "${inProgressSkills[0].name}" to convert it into verified skill proof.`
    );
  }
  const activeProj = state.projects.find((p) => p.status === 'in_progress');
  if (activeProj) {
    recommendedActions.push(
      `Finish remaining milestones in "${activeProj.title}" to add evidence across ${activeProj.alignedSkills.slice(0, 2).join(' & ')}.`
    );
  } else {
    recommendedActions.push(
      `Start a goal-aligned portfolio project in Build & Showcase to prove applied readiness.`
    );
  }

  return {
    targetRole: state.careerGoal.title,
    radarPoints,
    existingSkills,
    inProgressSkills,
    missingSkills,
    recommendedActions,
  };
}

export function computeDailyPriorities(state: CareerOSState): DailyPriorityAction[] {
  const actions: DailyPriorityAction[] = [];

  // Priority 1: Highest-priority pending or in-progress roadmap task
  const nextTask =
    state.roadmap.tasks.find((t) => t.status === 'in_progress') ||
    state.roadmap.tasks.find((t) => t.status === 'pending' && t.priority === 'high') ||
    state.roadmap.tasks.find((t) => t.status === 'pending');

  if (nextTask) {
    actions.push({
      id: `daily-task-${nextTask.id}`,
      title: nextTask.title,
      subtitle: `Week ${nextTask.weekNumber} Roadmap milestone${nextTask.relatedSkill ? ` • Builds ${nextTask.relatedSkill}` : ''}`,
      module: 'My Roadmap',
      route: '/roadmap',
      impactLabel: '+Roadmap & DNA Score',
      estimatedMinutes: Math.min(90, Math.max(25, nextTask.estimatedHours * 15)),
    });
  }

  // Priority 2: Active project milestone or missing skill resource
  const activeProject = state.projects.find((p) => p.status === 'in_progress');
  const nextMilestone = activeProject?.milestones.find((m) => !m.completed);
  if (activeProject && nextMilestone) {
    actions.push({
      id: `daily-proj-${nextMilestone.id}`,
      title: `Complete milestone: ${nextMilestone.title}`,
      subtitle: `Project: ${activeProject.title}`,
      module: 'Build & Showcase',
      route: '/projects',
      impactLabel: '+Portfolio Proof',
      estimatedMinutes: 45,
    });
  } else {
    const radar = computeCareerGapRadar(state);
    const gapSkill = radar.missingSkills[0] || radar.inProgressSkills[0]?.name;
    const matchedResource = state.learningResources.find(
      (r) => gapSkill && skillsMatch(r.skillName, gapSkill) && r.status !== 'completed'
    );
    if (matchedResource) {
      actions.push({
        id: `daily-learn-${matchedResource.id}`,
        title: `Study ${matchedResource.skillName}: ${matchedResource.title}`,
        subtitle: `Closes a gap for ${state.careerGoal.title}`,
        module: 'Learn & Upskill',
        route: '/learn',
        impactLabel: '+Skill Coverage',
        estimatedMinutes: 40,
      });
    }
  }

  // Priority 3: Identity improvement or upcoming opportunity
  const uncheckedLinkedIn = state.identity.linkedinChecklist.find((item) => !item.completed);
  if (uncheckedLinkedIn) {
    actions.push({
      id: `daily-identity-${uncheckedLinkedIn.id}`,
      title: uncheckedLinkedIn.label,
      subtitle: uncheckedLinkedIn.tip,
      module: 'Professional Identity',
      route: '/identity',
      impactLabel: '+Recruiter Readiness',
      estimatedMinutes: 20,
    });
  } else {
    const upcomingOpp = state.opportunities[0];
    if (upcomingOpp) {
      actions.push({
        id: `daily-opp-${upcomingOpp.id}`,
        title: `Review deadline: ${upcomingOpp.title}`,
        subtitle: `${upcomingOpp.category} • Deadline ${upcomingOpp.deadline}`,
        module: 'Opportunities',
        route: '/opportunities',
        impactLabel: '+Applied Experience',
        estimatedMinutes: 15,
      });
    }
  }

  return actions.slice(0, 3);
}

export function recomputeRecommendations(
  profile: StudentProfile,
  skills: StudentSkill[],
  savedTitles: string[] = []
): CareerRecommendation[] {
  const skillNames = skills.map((s) => s.name);

  return CAREER_BLUEPRINTS.map((bp, index) => {
    const streamMatch = bp.suitableStreams.includes(profile.academicStream) ? 28 : 12;

    const matchedSkills = bp.requiredSkills.filter((req) =>
      skillNames.some((s) => skillsMatch(s, req))
    );
    const skillRatio = matchedSkills.length / Math.max(1, bp.requiredSkills.length);
    const skillScore = Math.round(skillRatio * 42);

    const interestMatchCount = profile.interests.filter((interest) => {
      const low = interest.toLowerCase();
      return (
        bp.title.toLowerCase().includes(low) ||
        bp.category.toLowerCase().includes(low) ||
        bp.description.toLowerCase().includes(low) ||
        bp.requiredSkills.some((r) => r.toLowerCase().includes(low))
      );
    }).length;

    const pathBoost = profile.preferredCareerPaths.some((p) =>
      bp.title.toLowerCase().includes(p.toLowerCase()) ||
      p.toLowerCase().includes(bp.category.split(' ')[0].toLowerCase())
    )
      ? 14
      : 0;

    const rawScore = Math.min(96, Math.max(44, streamMatch + skillScore + Math.min(16, interestMatchCount * 8) + pathBoost + 10));

    const fitParts: string[] = [];
    if (bp.suitableStreams.includes(profile.academicStream)) {
      fitParts.push(`Strong fit for ${profile.academicStream} (${profile.branch || profile.degree})`);
    }
    if (matchedSkills.length > 0) {
      fitParts.push(`builds on your ${matchedSkills.slice(0, 2).join(' & ')} skills`);
    } else {
      fitParts.push(`offers an accessible entry path starting from ${bp.learningPath[0].toLowerCase()}`);
    }

    return {
      id: `rec-${index + 1}`,
      title: bp.title,
      category: bp.category,
      matchScore: rawScore,
      description: bp.description,
      requiredSkills: bp.requiredSkills,
      typicalResponsibilities: bp.typicalResponsibilities,
      learningPath: bp.learningPath,
      fitReason: fitParts.join(' and ') + '.',
      suitableStreams: bp.suitableStreams,
      isSaved: savedTitles.includes(bp.title),
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}

export function generateRoadmapForGoal(
  goal: CareerGoal,
  skills: StudentSkill[],
  weeklyHours: number
): CareerRoadmap {
  const missing = goal.requiredSkills.filter(
    (req) => !skills.some((s) => skillsMatch(s.name, req) && (s.status === 'known' || s.status === 'completed'))
  );
  const focusSkills = missing.length > 0 ? missing : goal.requiredSkills;

  const hoursPerTask = Math.max(2, Math.round(weeklyHours / 2));

  const tasks: RoadmapTask[] = [
    {
      id: `rt-${Date.now()}-1`,
      weekNumber: 1,
      title: `Audit & Baseline ${focusSkills[0] || 'Core Foundations'}`,
      description: `Review core concepts and complete an introductory exercise for ${goal.title}.`,
      taskType: 'learning',
      relatedSkill: focusSkills[0] || goal.requiredSkills[0] || 'Core',
      status: 'in_progress',
      priority: 'high',
      estimatedHours: hoursPerTask,
    },
    {
      id: `rt-${Date.now()}-2`,
      weekNumber: 2,
      title: `Applied Practice in ${focusSkills[1] || focusSkills[0] || 'Analysis'}`,
      description: `Solve 3 realistic case exercises aligned with ${goal.category}.`,
      taskType: 'learning',
      relatedSkill: focusSkills[1] || focusSkills[0] || 'Core',
      status: 'pending',
      priority: 'high',
      estimatedHours: hoursPerTask,
    },
    {
      id: `rt-${Date.now()}-3`,
      weekNumber: 3,
      title: `Kick Off Flagship ${goal.title} Portfolio Project`,
      description: `Scope problem statement, gather sample dataset or user interviews, and complete Milestone 1.`,
      taskType: 'project',
      relatedSkill: focusSkills[0] || '',
      status: 'pending',
      priority: 'high',
      estimatedHours: hoursPerTask + 2,
    },
    {
      id: `rt-${Date.now()}-4`,
      weekNumber: 4,
      title: `Strengthen ${focusSkills[2] || 'Communication & Synthesis'}`,
      description: `Translate technical or analytical findings into a crisp 1-page executive summary.`,
      taskType: 'learning',
      relatedSkill: focusSkills[2] || 'Business Storytelling',
      status: 'pending',
      priority: 'medium',
      estimatedHours: hoursPerTask,
    },
    {
      id: `rt-${Date.now()}-5`,
      weekNumber: 6,
      title: `Publish Showcase Case Study & Update Resume`,
      description: `Add completed project outcomes, quantified impact bullets, and refresh Professional Identity.`,
      taskType: 'career',
      relatedSkill: '',
      status: 'pending',
      priority: 'medium',
      estimatedHours: 3,
    },
    {
      id: `rt-${Date.now()}-6`,
      weekNumber: 8,
      title: `Mock Interview & Internship Readiness Check`,
      description: `Practice 5 role-specific interview prompts and apply to top-matched opportunities.`,
      taskType: 'milestone',
      relatedSkill: '',
      status: 'pending',
      priority: 'medium',
      estimatedHours: 4,
    },
  ];

  return {
    id: `roadmap-${Date.now()}`,
    title: `${goal.title} Readiness Roadmap`,
    shortTermGoal: `Build core proof in ${focusSkills.slice(0, 2).join(' and ')} within 4 weeks.`,
    longTermGoal: `Become internship-ready for ${goal.title} roles within ${goal.targetTimeline}.`,
    timeframeWeeks: 12,
    tasks,
  };
}

export function buildTailoredResources(
  goal: CareerGoal,
  skills: StudentSkill[],
  existing: LearningResource[] = []
): LearningResource[] {
  const existingMap = new Map(existing.map((r) => [r.id, r]));

  return CURATED_LEARNING_RESOURCES.map((res) => {
    const prev = existingMap.get(res.id);
    const matchesGoal = goal.requiredSkills.some((req) => skillsMatch(req, res.skillName));
    const matchedStudentSkill = skills.find((s) => skillsMatch(s.name, res.skillName));

    let status: LearningResource['status'] = prev?.status || 'not_started';
    let progressPercent = prev?.progressPercent ?? 0;

    if (!prev && matchedStudentSkill?.status === 'completed') {
      status = 'completed';
      progressPercent = 100;
    } else if (!prev && matchedStudentSkill?.status === 'in_progress') {
      status = 'in_progress';
      progressPercent = 45;
    }

    return {
      ...res,
      status,
      progressPercent,
      whyRecommended: matchesGoal
        ? `Directly required for your target goal (${goal.title}).`
        : `Valuable cross-disciplinary skill for broader career agility.`,
    };
  }).sort((a, b) => {
    const aGoal = goal.requiredSkills.some((r) => skillsMatch(r, a.skillName)) ? 1 : 0;
    const bGoal = goal.requiredSkills.some((r) => skillsMatch(r, b.skillName)) ? 1 : 0;
    return bGoal - aGoal;
  });
}

export function computeInternshipMatch(
  job: InternshipListing,
  state: CareerOSState
): { score: number; matchedSkills: string[]; missingSkills: string[]; explanation: string } {
  const matchedSkills = job.requiredSkills.filter((req) =>
    state.skills.some((s) => skillsMatch(s.name, req) && (s.status === 'known' || s.status === 'completed'))
  );
  const partialSkills = job.requiredSkills.filter(
    (req) =>
      !matchedSkills.includes(req) &&
      state.skills.some((s) => skillsMatch(s.name, req) && s.status === 'in_progress')
  );
  const missingSkills = job.requiredSkills.filter(
    (req) => !matchedSkills.includes(req) && !partialSkills.includes(req)
  );

  const skillScore =
    ((matchedSkills.length + partialSkills.length * 0.5) / Math.max(1, job.requiredSkills.length)) * 65;
  const streamBoost = job.suitableStreams.includes(state.profile.academicStream) ? 20 : 8;
  const goalBoost =
    job.category === state.careerGoal.category ||
    job.roleTitle.toLowerCase().includes(state.careerGoal.title.split(' ')[0].toLowerCase())
      ? 15
      : 4;

  const score = Math.min(98, Math.round(skillScore + streamBoost + goalBoost));

  const parts: string[] = [];
  if (matchedSkills.length > 0) {
    parts.push(`Strong skill overlap in ${matchedSkills.join(', ')}`);
  }
  if (partialSkills.length > 0) {
    parts.push(`actively building ${partialSkills.join(', ')}`);
  }
  if (missingSkills.length > 0) {
    parts.push(`closing ${missingSkills.slice(0, 2).join(', ')} will raise competitiveness`);
  }

  return {
    score,
    matchedSkills,
    missingSkills,
    explanation: parts.join(' • ') || `Aligned with your ${state.profile.academicStream} academic track.`,
  };
}

export function computeOpportunityMatch(
  opp: Opportunity,
  state: CareerOSState
): { score: number; reason: string } {
  const streamOk = opp.relevantStreams.includes(state.profile.academicStream);
  const matched = opp.relevantSkills.filter((req) =>
    state.skills.some((s) => skillsMatch(s.name, req))
  );
  const score = Math.min(97, (streamOk ? 55 : 35) + matched.length * 14);
  const reason = matched.length
    ? `Matches your ${matched.slice(0, 2).join(' & ')} skills and ${state.profile.academicStream} background.`
    : `Open to ${state.profile.academicStream} students exploring ${opp.category.toLowerCase()} experiences.`;
  return { score, reason };
}

export function simulateCareerPivot(
  targetTitle: string,
  state: CareerOSState
): PivotSimulationResult {
  const blueprint =
    CAREER_BLUEPRINTS.find((b) => b.title === targetTitle) || CAREER_BLUEPRINTS[0];

  const transferableSkills = blueprint.requiredSkills.filter((req) =>
    state.skills.some(
      (s) =>
        skillsMatch(s.name, req) &&
        (s.status === 'known' || s.status === 'completed' || s.status === 'in_progress')
    )
  );
  const newSkillGaps = blueprint.requiredSkills.filter(
    (req) => !transferableSkills.includes(req)
  );

  const weeklyHours = Math.max(4, state.profile.weeklyLearningHours || 8);
  const estimatedHours = newSkillGaps.length * 8 + 10; // ~8h per new skill + 10h flagship project
  const estimatedWeeks = Math.max(3, Math.ceil(estimatedHours / weeklyHours));

  const streamBonus =
    state.profile.academicStream === 'Undecided / Exploring' ||
    blueprint.suitableStreams.includes(state.profile.academicStream)
      ? 24
      : 10;
  const overlapScore = Math.round(
    (transferableSkills.length / Math.max(1, blueprint.requiredSkills.length)) * 65
  );
  const projectedMatchScore = Math.min(96, Math.max(48, overlapScore + streamBonus + 12));

  const summary = transferableSkills.length
    ? `You keep ${transferableSkills.length} transferable strength(s) (${transferableSkills.join(', ')}) and only need to bridge ${newSkillGaps.length} new skill(s) at ${weeklyHours}h/week.`
    : `This would be a fresh pivot requiring ${newSkillGaps.length} foundational skill(s) over ~${estimatedWeeks} weeks at ${weeklyHours}h/week.`;

  return {
    targetTitle: blueprint.title,
    targetCategory: blueprint.category,
    transferableSkills,
    newSkillGaps,
    estimatedWeeks,
    projectedMatchScore,
    summary,
  };
}

const TRAIT_MAP: Record<
  string,
  { streams: AcademicStream[]; careers: string[]; blurb: string }
> = {
  Analytical: {
    streams: ['Commerce', 'Science', 'Engineering'],
    careers: ['Data & Decision Analyst', 'Financial & Valuation Analyst'],
    blurb: 'You naturally break problems into patterns, metrics, and structured evidence.',
  },
  Builder: {
    streams: ['Engineering', 'Interdisciplinary', 'Science'],
    careers: ['Software & AI Application Engineer', 'Associate Product Manager'],
    blurb: 'You learn fastest by making tangible tools, prototypes, and working systems.',
  },
  Communicator: {
    streams: ['Arts & Humanities', 'Management', 'Interdisciplinary'],
    careers: ['UX Researcher & Content Strategist', 'Associate Product Manager'],
    blurb: 'You excel at understanding people, framing narratives, and synthesizing human insights.',
  },
  Strategist: {
    streams: ['Management', 'Commerce', 'Interdisciplinary'],
    careers: ['Strategy & Management Consultant', 'Associate Product Manager'],
    blurb: 'You enjoy aligning teams, weighing trade-offs, and driving big-picture outcomes.',
  },
  Investigator: {
    streams: ['Science', 'Arts & Humanities', 'Interdisciplinary'],
    careers: ['Scientific & Biotech Data Associate', 'Policy, ESG & Impact Analyst'],
    blurb: 'You thrive on deep inquiry, experiments, and solving societal or scientific questions.',
  },
};

export function evaluateAptitudeQuiz(
  traitsSelected: string[]
): AptitudeResult {
  const counts: Record<string, number> = {};
  traitsSelected.forEach((t) => {
    counts[t] = (counts[t] || 0) + 1;
  });

  const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const dominantTrait = ranked[0]?.[0] || 'Analytical';
  const secondaryTrait = ranked[1]?.[0] || (dominantTrait === 'Analytical' ? 'Builder' : 'Analytical');

  const domInfo = TRAIT_MAP[dominantTrait] || TRAIT_MAP.Analytical;
  const secInfo = TRAIT_MAP[secondaryTrait] || TRAIT_MAP.Builder;

  const recommendedStreams = Array.from(
    new Set([...domInfo.streams.slice(0, 2), secInfo.streams[0]])
  );
  const recommendedCareers = Array.from(
    new Set([...domInfo.careers, secInfo.careers[0]])
  );

  return {
    completedAt: new Date().toISOString(),
    dominantTrait,
    secondaryTrait,
    recommendedStreams,
    recommendedCareers,
    summary: `Primary trait: ${dominantTrait} (${domInfo.blurb}) paired with ${secondaryTrait}.`,
  };
}
