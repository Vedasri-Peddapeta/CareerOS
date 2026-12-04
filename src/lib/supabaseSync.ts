import { DEMO_INTERNSHIPS, DEMO_OPPORTUNITIES, PROJECT_TEMPLATES } from '../data/careerCatalog';
import { createInitialDemoState } from '../data/demoStudent';
import {
  buildTailoredResources,
  computeCareerDNA,
  recomputeRecommendations,
} from './careerEngine';
import { supabase } from './supabase';
import {
  AcademicStream,
  AgentMessage,
  ApplicationStatus,
  AptitudeResult,
  CareerGoal,
  CareerOSState,
  EducationStage,
  ExperienceLevel,
  ProfessionalIdentity,
  RoadmapTask,
  SkillStatus,
  StudentProfile,
  StudentProject,
  StudentSkill,
} from '../types/career';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function deterministicUuid(seed: string): string {
  if (UUID_REGEX.test(seed)) return seed;
  let h1 = 0x811c9dc5;
  let h2 = 0x811c9dc5;
  let h3 = 0x811c9dc5;
  let h4 = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    const c = seed.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (c + i), 0x01000193) >>> 0;
    h3 = Math.imul(h3 ^ (c * 3 + 7), 0x01000193) >>> 0;
    h4 = Math.imul(h4 ^ (c * 5 + 13), 0x01000193) >>> 0;
  }
  const hex = (n: number) => n.toString(16).padStart(8, '0');
  const a = hex(h1);
  const b = hex(h2);
  const c = hex(h3);
  const d = hex(h4);
  return `${a}-${b.slice(0, 4)}-4${b.slice(5, 8)}-8${c.slice(1, 4)}-${c.slice(4, 8)}${d}`;
}

export interface SyncResult {
  ok: boolean;
  error?: string;
}

export async function loadStudentWorkspaceFromSupabase(
  userId: string,
  email: string,
  fallbackName: string
): Promise<{ state: CareerOSState; hasRemoteProfile: boolean; error?: string }> {
  const base = createInitialDemoState();

  if (!supabase) {
    return { state: base, hasRemoteProfile: false, error: 'Supabase client not configured.' };
  }

  const { data: profileRow, error: profileErr } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (profileErr) {
    return {
      state: {
        ...base,
        mode: 'supabase',
        authenticated: true,
        profile: {
          ...base.profile,
          id: userId,
          email,
          fullName: fallbackName || '',
          onboardingCompleted: false,
        },
      },
      hasRemoteProfile: false,
      error: profileErr.message,
    };
  }

  if (!profileRow || !profileRow.onboarding_completed) {
    return {
      state: {
        ...base,
        mode: 'supabase',
        authenticated: true,
        profile: {
          ...base.profile,
          id: userId,
          email: profileRow?.email || email,
          fullName: profileRow?.full_name || fallbackName || '',
          college: profileRow?.college || '',
          degree: profileRow?.degree || '',
          branch: profileRow?.branch || '',
          onboardingCompleted: false,
          interests: [],
          preferredCareerPaths: [],
        },
      },
      hasRemoteProfile: Boolean(profileRow),
    };
  }

  const [
    skillsRes,
    interestsRes,
    goalsRes,
    recsRes,
    roadmapsRes,
    tasksRes,
    progressRes,
    projectsRes,
    appsRes,
    resumeRes,
    convRes,
    msgsRes,
  ] = await Promise.all([
    supabase.from('skills').select('*').eq('user_id', userId),
    supabase.from('interests').select('*').eq('user_id', userId),
    supabase.from('career_goals').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
    supabase.from('career_recommendations').select('*').eq('user_id', userId),
    supabase.from('roadmaps').select('*').eq('user_id', userId).order('updated_at', { ascending: false }),
    supabase.from('roadmap_tasks').select('*').eq('user_id', userId).order('week_number', { ascending: true }),
    supabase.from('learning_progress').select('*').eq('user_id', userId),
    supabase.from('projects').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
    supabase.from('applications').select('*').eq('user_id', userId),
    supabase.from('resumes').select('*').eq('user_id', userId).maybeSingle(),
    supabase.from('ai_conversations').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
    supabase.from('ai_messages').select('*').eq('user_id', userId).order('created_at', { ascending: true }),
  ]);

  const interests = (interestsRes.data || []).map((r) => String(r.topic));

  const profile: StudentProfile = {
    id: userId,
    email: profileRow.email || email,
    fullName: profileRow.full_name || fallbackName || 'Student',
    educationStage: (profileRow.education_stage as EducationStage) || 'Undergraduate',
    college: profileRow.college || '',
    degree: profileRow.degree || '',
    academicStream: (profileRow.academic_stream as AcademicStream) || 'Engineering',
    branch: profileRow.branch || '',
    currentYear: profileRow.current_year || '2nd Year',
    experienceLevel: (profileRow.experience_level as ExperienceLevel) || 'Beginner',
    preferredIndustries: profileRow.preferred_industries || [],
    weeklyLearningHours: Number(profileRow.weekly_learning_hours) || 8,
    githubUsername: profileRow.github_username || '',
    linkedinUrl: profileRow.linkedin_url || '',
    portfolioHeadline: profileRow.portfolio_headline || '',
    onboardingCompleted: Boolean(profileRow.onboarding_completed),
    interests,
    preferredCareerPaths: [],
    aptitudeResult: (profileRow.aptitude_result as AptitudeResult | undefined) || undefined,
  };

  const skills: StudentSkill[] = (skillsRes.data || []).map((s) => ({
    id: String(s.id),
    name: String(s.name),
    category: String(s.category || 'Core'),
    status: (s.status as SkillStatus) || 'known',
    proficiency: Number(s.proficiency) || 50,
    evidenceCount: Number(s.evidence_count) || 0,
    source: (s.source as StudentSkill['source']) || 'onboarding',
  }));

  const primaryGoalRow = goalsRes.data?.[0];
  const careerGoal: CareerGoal = primaryGoalRow
    ? {
        id: String(primaryGoalRow.id),
        title: String(primaryGoalRow.title),
        category: String(primaryGoalRow.category),
        targetTimeline: String(primaryGoalRow.target_timeline || '3 months'),
        isPrimary: Boolean(primaryGoalRow.is_primary),
        rationale: String(primaryGoalRow.rationale || ''),
        requiredSkills: Array.isArray(primaryGoalRow.required_skills)
          ? primaryGoalRow.required_skills.map(String)
          : base.careerGoal.requiredSkills,
      }
    : base.careerGoal;

  const careerRecommendations =
    recsRes.data && recsRes.data.length > 0
      ? recsRes.data.map((r) => ({
          id: String(r.id),
          title: String(r.title),
          category: String(r.category),
          matchScore: Number(r.match_score) || 70,
          description: String(r.description),
          requiredSkills: Array.isArray(r.required_skills) ? r.required_skills.map(String) : [],
          typicalResponsibilities: Array.isArray(r.typical_responsibilities)
            ? r.typical_responsibilities.map(String)
            : [],
          learningPath: Array.isArray(r.learning_path) ? r.learning_path.map(String) : [],
          fitReason: String(r.fit_reason || ''),
          suitableStreams: Array.isArray(r.suitable_streams)
            ? (r.suitable_streams as AcademicStream[])
            : [],
          isSaved: Boolean(r.is_saved),
        }))
      : recomputeRecommendations(profile, skills, [careerGoal.title]);

  const roadmapRow = roadmapsRes.data?.[0];
  const roadmapTasks: RoadmapTask[] = (tasksRes.data || []).map((t) => ({
    id: String(t.id),
    weekNumber: Number(t.week_number) || 1,
    title: String(t.title),
    description: String(t.description || ''),
    taskType: (t.task_type as RoadmapTask['taskType']) || 'learning',
    relatedSkill: String(t.related_skill || ''),
    status: (t.status as RoadmapTask['status']) || 'pending',
    priority: (t.priority as RoadmapTask['priority']) || 'medium',
    estimatedHours: Number(t.estimated_hours) || 3,
    completedAt: t.completed_at ? String(t.completed_at) : undefined,
  }));

  const roadmap = roadmapRow
    ? {
        id: String(roadmapRow.id),
        title: String(roadmapRow.title),
        shortTermGoal: String(roadmapRow.short_term_goal),
        longTermGoal: String(roadmapRow.long_term_goal),
        timeframeWeeks: Number(roadmapRow.timeframe_weeks) || 12,
        tasks: roadmapTasks,
      }
    : base.roadmap;

  const progressByKey = new Map<string, { progressPercent: number; status: 'not_started' | 'in_progress' | 'completed' }>();
  (progressRes.data || []).forEach((p) => {
    const key = String(p.notes || p.skill_name || '');
    if (key) {
      progressByKey.set(key, {
        progressPercent: Number(p.progress_percent) || 0,
        status: (p.status as 'not_started' | 'in_progress' | 'completed') || 'not_started',
      });
    }
  });

  const learningResources = buildTailoredResources(careerGoal, skills).map((res) => {
    const saved = progressByKey.get(res.id);
    return saved ? { ...res, progressPercent: saved.progressPercent, status: saved.status } : res;
  });

  const projects: StudentProject[] =
    projectsRes.data && projectsRes.data.length > 0
      ? projectsRes.data.map((p) => ({
          id: String(p.id),
          title: String(p.title),
          summary: String(p.summary),
          difficulty: (p.difficulty as StudentProject['difficulty']) || 'Intermediate',
          status: (p.status as StudentProject['status']) || 'recommended',
          toolsAndTech: Array.isArray(p.tools_and_tech) ? p.tools_and_tech.map(String) : [],
          alignedSkills: Array.isArray(p.aligned_skills) ? p.aligned_skills.map(String) : [],
          milestones: Array.isArray(p.milestones)
            ? (p.milestones as StudentProject['milestones'])
            : [],
          showcaseUrl: String(p.showcase_url || ''),
          githubRepoUrl: String(p.github_repo_url || ''),
          impactStatement: String(p.impact_statement || ''),
          goalAlignment: careerGoal.title,
        }))
      : PROJECT_TEMPLATES.map((tpl) => ({
          ...tpl,
          status: tpl.goalAlignment === careerGoal.title ? 'in_progress' : 'recommended',
        }));

  const appByRole = new Map<string, { status: ApplicationStatus; notes: string; appliedDate?: string }>();
  (appsRes.data || []).forEach((a) => {
    appByRole.set(String(a.role_title), {
      status: (a.status as ApplicationStatus) || 'saved',
      notes: String(a.notes || ''),
      appliedDate: a.applied_date ? String(a.applied_date) : undefined,
    });
  });

  const internships = DEMO_INTERNSHIPS.map((job) => {
    const saved = appByRole.get(job.roleTitle);
    return saved
      ? {
          ...job,
          applicationStatus: saved.status,
          notes: saved.notes,
          appliedDate: saved.appliedDate,
        }
      : job;
  });

  const resumeRow = resumeRes.data;
  const identity: ProfessionalIdentity = resumeRow
    ? {
        headline: String(resumeRow.headline || profile.portfolioHeadline || ''),
        summaryBio: String(resumeRow.summary_bio || ''),
        elevatorPitch: String(resumeRow.elevator_pitch || ''),
        experiences: Array.isArray(resumeRow.experiences)
          ? (resumeRow.experiences as ProfessionalIdentity['experiences'])
          : [],
        achievements: Array.isArray(resumeRow.achievements)
          ? (resumeRow.achievements as ProfessionalIdentity['achievements'])
          : [],
        portfolioNotes: String(resumeRow.portfolio_notes || ''),
        linkedinChecklist: Array.isArray(resumeRow.linkedin_checklist)
          ? (resumeRow.linkedin_checklist as ProfessionalIdentity['linkedinChecklist'])
          : base.identity.linkedinChecklist,
        resumeSuggestions: base.identity.resumeSuggestions,
      }
    : {
        ...base.identity,
        headline: profile.portfolioHeadline || base.identity.headline,
      };

  const messages: AgentMessage[] =
    convRes.data && convRes.data.length > 0 && msgsRes.data && msgsRes.data.length > 0
      ? msgsRes.data.map((m) => ({
          id: String(m.id),
          role: (m.role as AgentMessage['role']) || 'assistant',
          content: String(m.content),
          timestamp: String(m.created_at || new Date().toISOString()),
          proposedActions: Array.isArray(m.proposed_actions)
            ? (m.proposed_actions as AgentMessage['proposedActions'])
            : [],
          isDemoResponse: Boolean(m.is_demo_response),
        }))
      : [
          {
            id: `msg-welcome-${userId}`,
            role: 'assistant',
            content: `Welcome back, ${profile.fullName.split(' ')[0]}! Your CareerOS workspace is synced with Supabase.`,
            timestamp: new Date().toISOString(),
            isDemoResponse: false,
          },
        ];

  return {
    hasRemoteProfile: true,
    state: {
      mode: 'supabase',
      authenticated: true,
      profile,
      skills,
      careerGoal,
      careerRecommendations,
      roadmap,
      learningResources,
      projects,
      opportunities: DEMO_OPPORTUNITIES,
      internships,
      identity,
      messages,
    },
  };
}

export async function syncStudentWorkspaceToSupabase(
  userId: string,
  state: CareerOSState
): Promise<SyncResult> {
  if (!supabase) {
    return { ok: false, error: 'Supabase client not configured.' };
  }

  // 1. Profile upsert (with fallback if migration 002 columns aren't created yet)
  const baseProfileRow = {
    id: userId,
    email: state.profile.email || 'student@careeros.app',
    full_name: state.profile.fullName || 'Student',
    college: state.profile.college || '',
    degree: state.profile.degree || '',
    academic_stream: state.profile.academicStream || 'Engineering',
    branch: state.profile.branch || '',
    current_year: state.profile.currentYear || '2nd Year',
    experience_level: state.profile.experienceLevel || 'Beginner',
    preferred_industries: state.profile.preferredIndustries || [],
    weekly_learning_hours: state.profile.weeklyLearningHours || 8,
    github_username: state.profile.githubUsername || '',
    linkedin_url: state.profile.linkedinUrl || '',
    portfolio_headline: state.profile.portfolioHeadline || '',
    onboarding_completed: state.profile.onboardingCompleted,
    updated_at: new Date().toISOString(),
  };

  const extendedProfileRow = {
    ...baseProfileRow,
    education_stage: state.profile.educationStage || 'Undergraduate',
    aptitude_result: state.profile.aptitudeResult || null,
  };

  let { error: profileErr } = await supabase.from('profiles').upsert(extendedProfileRow);
  if (profileErr && profileErr.message.toLowerCase().includes('column')) {
    const retry = await supabase.from('profiles').upsert(baseProfileRow);
    profileErr = retry.error;
  }
  if (profileErr) {
    return { ok: false, error: `profiles: ${profileErr.message}` };
  }

  // 2. Skills (replace for user)
  await supabase.from('skills').delete().eq('user_id', userId);
  if (state.skills.length > 0) {
    const skillRows = state.skills.map((s) => ({
      id: deterministicUuid(`skill:${userId}:${s.name.toLowerCase()}`),
      user_id: userId,
      name: s.name,
      category: s.category,
      status: s.status,
      proficiency: Math.max(0, Math.min(100, Math.round(s.proficiency))),
      evidence_count: s.evidenceCount,
      source: s.source,
      updated_at: new Date().toISOString(),
    }));
    const { error } = await supabase.from('skills').insert(skillRows);
    if (error) return { ok: false, error: `skills: ${error.message}` };
  }

  // 3. Interests
  await supabase.from('interests').delete().eq('user_id', userId);
  if (state.profile.interests.length > 0) {
    const interestRows = state.profile.interests.map((topic, idx) => ({
      id: deterministicUuid(`interest:${userId}:${idx}:${topic}`),
      user_id: userId,
      topic,
      strength: 4,
    }));
    await supabase.from('interests').insert(interestRows);
  }

  // 4. Career Goal
  const goalId = deterministicUuid(`goal:${userId}`);
  const { error: goalErr } = await supabase.from('career_goals').upsert({
    id: goalId,
    user_id: userId,
    title: state.careerGoal.title,
    category: state.careerGoal.category,
    target_timeline: state.careerGoal.targetTimeline,
    is_primary: true,
    rationale: state.careerGoal.rationale,
    required_skills: state.careerGoal.requiredSkills,
    updated_at: new Date().toISOString(),
  });
  if (goalErr) return { ok: false, error: `career_goals: ${goalErr.message}` };

  // 5. Career Recommendations
  await supabase.from('career_recommendations').delete().eq('user_id', userId);
  if (state.careerRecommendations.length > 0) {
    await supabase.from('career_recommendations').insert(
      state.careerRecommendations.map((c) => ({
        id: deterministicUuid(`rec:${userId}:${c.title}`),
        user_id: userId,
        title: c.title,
        category: c.category,
        match_score: c.matchScore,
        description: c.description,
        required_skills: c.requiredSkills,
        typical_responsibilities: c.typicalResponsibilities,
        learning_path: c.learningPath,
        fit_reason: c.fitReason,
        suitable_streams: c.suitableStreams,
        is_saved: c.isSaved,
      }))
    );
  }

  // 6. Roadmap + Roadmap Tasks
  const roadmapId = deterministicUuid(`roadmap:${userId}`);
  const { error: rmErr } = await supabase.from('roadmaps').upsert({
    id: roadmapId,
    user_id: userId,
    career_goal_id: goalId,
    title: state.roadmap.title,
    short_term_goal: state.roadmap.shortTermGoal,
    long_term_goal: state.roadmap.longTermGoal,
    timeframe_weeks: state.roadmap.timeframeWeeks,
    updated_at: new Date().toISOString(),
  });
  if (rmErr) return { ok: false, error: `roadmaps: ${rmErr.message}` };

  await supabase.from('roadmap_tasks').delete().eq('user_id', userId);
  if (state.roadmap.tasks.length > 0) {
    const { error: taskErr } = await supabase.from('roadmap_tasks').insert(
      state.roadmap.tasks.map((t) => ({
        id: deterministicUuid(`task:${userId}:${t.id}`),
        user_id: userId,
        roadmap_id: roadmapId,
        week_number: t.weekNumber,
        title: t.title,
        description: t.description,
        task_type: t.taskType,
        related_skill: t.relatedSkill,
        status: t.status,
        priority: t.priority,
        estimated_hours: t.estimatedHours,
        completed_at: t.completedAt || null,
        updated_at: new Date().toISOString(),
      }))
    );
    if (taskErr) return { ok: false, error: `roadmap_tasks: ${taskErr.message}` };
  }

  // 7. Learning Progress
  await supabase.from('learning_progress').delete().eq('user_id', userId);
  const activeLearning = state.learningResources.filter((r) => r.status !== 'not_started' || r.progressPercent > 0);
  if (activeLearning.length > 0) {
    await supabase.from('learning_progress').insert(
      activeLearning.map((r) => ({
        id: deterministicUuid(`lp:${userId}:${r.id}`),
        user_id: userId,
        resource_id: null,
        skill_name: r.skillName,
        progress_percent: r.progressPercent,
        status: r.status,
        notes: r.id,
        completed_at: r.status === 'completed' ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      }))
    );
  }

  // 8. Projects
  await supabase.from('projects').delete().eq('user_id', userId);
  if (state.projects.length > 0) {
    await supabase.from('projects').insert(
      state.projects.map((p) => ({
        id: deterministicUuid(`proj:${userId}:${p.id}`),
        user_id: userId,
        title: p.title,
        summary: p.summary,
        difficulty: p.difficulty,
        status: p.status,
        tools_and_tech: p.toolsAndTech,
        aligned_skills: p.alignedSkills,
        milestones: p.milestones,
        showcase_url: p.showcaseUrl,
        github_repo_url: p.githubRepoUrl,
        impact_statement: p.impactStatement,
        updated_at: new Date().toISOString(),
      }))
    );
  }

  // 9. Applications
  await supabase.from('applications').delete().eq('user_id', userId);
  const trackedApps = state.internships.filter(
    (j) => j.applicationStatus !== 'saved' || Boolean(j.notes)
  );
  if (trackedApps.length > 0) {
    await supabase.from('applications').insert(
      trackedApps.map((j) => ({
        id: deterministicUuid(`app:${userId}:${j.id}`),
        user_id: userId,
        role_title: j.roleTitle,
        company: j.company,
        listing_type: j.listingType,
        location: j.location,
        required_skills: j.requiredSkills,
        status: j.applicationStatus,
        notes: j.notes,
        applied_date: j.appliedDate || null,
        is_demo_listing: j.isDemoListing,
        updated_at: new Date().toISOString(),
      }))
    );
  }

  // 10. Resumes (Professional Identity)
  const { error: resErr } = await supabase.from('resumes').upsert(
    {
      user_id: userId,
      headline: state.identity.headline,
      summary_bio: state.identity.summaryBio,
      elevator_pitch: state.identity.elevatorPitch,
      education: [
        {
          degree: state.profile.degree,
          college: state.profile.college,
          year: state.profile.currentYear,
          stream: state.profile.academicStream,
        },
      ],
      experiences: state.identity.experiences,
      achievements: state.identity.achievements,
      portfolio_notes: state.identity.portfolioNotes,
      linkedin_checklist: state.identity.linkedinChecklist,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' }
  );
  if (resErr) return { ok: false, error: `resumes: ${resErr.message}` };

  // 11. Career Assessments (Career DNA snapshot)
  const dna = computeCareerDNA(state);
  await supabase.from('career_assessments').upsert({
    id: deterministicUuid(`dna:${userId}`),
    user_id: userId,
    overall_score: dna.overallScore,
    dimensions: dna.dimensions,
    strengths: dna.strengths,
    focus_areas: dna.focusAreas,
    methodology_note: dna.methodologyNote,
  });

  // 12. AI Conversation & Messages
  const convId = deterministicUuid(`conv:${userId}`);
  await supabase.from('ai_conversations').upsert({
    id: convId,
    user_id: userId,
    title: `${state.profile.fullName}'s Career Agent`,
    updated_at: new Date().toISOString(),
  });

  await supabase.from('ai_messages').delete().eq('user_id', userId);
  if (state.messages.length > 0) {
    await supabase.from('ai_messages').insert(
      state.messages.map((m) => ({
        id: deterministicUuid(`msg:${userId}:${m.id}`),
        user_id: userId,
        conversation_id: convId,
        role: m.role,
        content: m.content,
        proposed_actions: m.proposedActions || [],
        is_demo_response: Boolean(m.isDemoResponse),
        created_at: m.timestamp || new Date().toISOString(),
      }))
    );
  }

  return { ok: true };
}
