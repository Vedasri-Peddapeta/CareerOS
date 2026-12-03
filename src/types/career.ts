export type EducationStage =
  | 'Class 10'
  | 'Class 11-12 (Intermediate)'
  | 'Undergraduate'
  | 'Postgraduate';

export type AcademicStream =
  | 'Undecided / Exploring'
  | 'Engineering'
  | 'Management'
  | 'Commerce'
  | 'Arts & Humanities'
  | 'Science'
  | 'Interdisciplinary';

export type ExperienceLevel = 'Beginner' | 'Exploring' | 'Intermediate' | 'Advanced';

export type SkillStatus = 'known' | 'in_progress' | 'target' | 'completed';

export interface AptitudeResult {
  completedAt: string;
  dominantTrait: string;
  secondaryTrait: string;
  recommendedStreams: AcademicStream[];
  recommendedCareers: string[];
  summary: string;
}

export interface StudentProfile {
  id: string;
  email: string;
  fullName: string;
  educationStage: EducationStage;
  college: string;
  degree: string;
  academicStream: AcademicStream;
  branch: string;
  currentYear: string;
  experienceLevel: ExperienceLevel;
  preferredIndustries: string[];
  weeklyLearningHours: number;
  githubUsername: string;
  linkedinUrl: string;
  portfolioHeadline: string;
  onboardingCompleted: boolean;
  interests: string[];
  preferredCareerPaths: string[];
  aptitudeResult?: AptitudeResult;
}

export interface StudentSkill {
  id: string;
  name: string;
  category: string;
  status: SkillStatus;
  proficiency: number; // 0-100
  evidenceCount: number;
  source: 'onboarding' | 'learning' | 'project' | 'roadmap' | 'ai';
}

export interface CareerGoal {
  id: string;
  title: string;
  category: string;
  targetTimeline: string;
  isPrimary: boolean;
  rationale: string;
  requiredSkills: string[];
}

export interface CareerRecommendation {
  id: string;
  title: string;
  category: string;
  matchScore: number;
  description: string;
  requiredSkills: string[];
  typicalResponsibilities: string[];
  learningPath: string[];
  fitReason: string;
  suitableStreams: AcademicStream[];
  isSaved: boolean;
}

export type RoadmapTaskType = 'learning' | 'project' | 'career' | 'milestone';
export type RoadmapTaskStatus = 'pending' | 'in_progress' | 'completed';

export interface RoadmapTask {
  id: string;
  weekNumber: number;
  title: string;
  description: string;
  taskType: RoadmapTaskType;
  relatedSkill: string;
  status: RoadmapTaskStatus;
  priority: 'high' | 'medium' | 'low';
  estimatedHours: number;
  completedAt?: string;
}

export interface CareerRoadmap {
  id: string;
  title: string;
  shortTermGoal: string;
  longTermGoal: string;
  timeframeWeeks: number;
  tasks: RoadmapTask[];
}

export interface LearningResource {
  id: string;
  title: string;
  provider: string;
  resourceType: 'course' | 'documentation' | 'video' | 'interactive' | 'guide';
  url: string;
  skillName: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedHours: number;
  progressPercent: number;
  status: 'not_started' | 'in_progress' | 'completed';
  whyRecommended: string;
  isCurated: boolean;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  completed: boolean;
}

export interface StudentProject {
  id: string;
  title: string;
  summary: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  status: 'recommended' | 'in_progress' | 'completed';
  toolsAndTech: string[];
  alignedSkills: string[];
  milestones: ProjectMilestone[];
  showcaseUrl: string;
  githubRepoUrl: string;
  impactStatement: string;
  goalAlignment: string;
}

export type OpportunityCategory =
  | 'Hackathon'
  | 'Competition'
  | 'Workshop'
  | 'Scholarship'
  | 'Conference'
  | 'Student Event';

export interface Opportunity {
  id: string;
  title: string;
  organizer: string;
  category: OpportunityCategory;
  deadline: string;
  mode: 'Online' | 'In-Person' | 'Hybrid';
  location: string;
  description: string;
  eligibility: string;
  relevantStreams: AcademicStream[];
  relevantSkills: string[];
  url: string;
  isDemoListing: boolean;
  bookmarked: boolean;
}

export type ApplicationStatus =
  | 'saved'
  | 'preparing'
  | 'applied'
  | 'interviewing'
  | 'offer'
  | 'archived';

export interface InternshipListing {
  id: string;
  roleTitle: string;
  company: string;
  listingType: 'Internship' | 'Full-Time' | 'Fellowship';
  location: string;
  stipendOrComp: string;
  category: string;
  suitableStreams: AcademicStream[];
  requiredSkills: string[];
  description: string;
  applicationStatus: ApplicationStatus;
  notes: string;
  appliedDate?: string;
  interviewQuestions: string[];
  isDemoListing: boolean;
}

export interface ResumeExperience {
  id: string;
  role: string;
  organization: string;
  duration: string;
  bullets: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface LinkedInChecklistItem {
  id: string;
  label: string;
  tip: string;
  completed: boolean;
}

export interface ProfessionalIdentity {
  headline: string;
  summaryBio: string;
  elevatorPitch: string;
  experiences: ResumeExperience[];
  achievements: AchievementItem[];
  portfolioNotes: string;
  linkedinChecklist: LinkedInChecklistItem[];
  resumeSuggestions: string[];
}

export interface CareerDNADimension {
  key: string;
  label: string;
  score: number;
  weight: number;
  explanation: string;
}

export interface CareerDNA {
  overallScore: number;
  dimensions: CareerDNADimension[];
  strengths: string[];
  focusAreas: string[];
  readinessLabel: string;
  methodologyNote: string;
}

export interface CareerGapRadarData {
  targetRole: string;
  radarPoints: Array<{
    axis: string;
    current: number;
    target: number;
  }>;
  existingSkills: StudentSkill[];
  inProgressSkills: StudentSkill[];
  missingSkills: string[];
  recommendedActions: string[];
}

export interface DailyPriorityAction {
  id: string;
  title: string;
  subtitle: string;
  module: 'Learn & Upskill' | 'My Roadmap' | 'Build & Showcase' | 'Professional Identity' | 'Opportunities';
  route: string;
  impactLabel: string;
  estimatedMinutes: number;
}

export interface PivotSimulationResult {
  targetTitle: string;
  targetCategory: string;
  transferableSkills: string[];
  newSkillGaps: string[];
  estimatedWeeks: number;
  projectedMatchScore: number;
  summary: string;
}

export interface InterviewEvaluation {
  score: number;
  strengths: string[];
  missingSignal: string[];
  improvedAnswer: string;
  feedback: string;
}

export type ProposedAgentActionType =
  | 'add_roadmap_task'
  | 'add_target_skill'
  | 'add_project'
  | 'switch_career_goal'
  | 'update_resume_headline';

export interface ProposedAgentAction {
  id: string;
  type: ProposedAgentActionType;
  label: string;
  description: string;
  payload: Record<string, unknown>;
  applied?: boolean;
}

export interface AgentMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  proposedActions?: ProposedAgentAction[];
  isDemoResponse?: boolean;
}

export interface CareerOSState {
  mode: 'demo' | 'supabase';
  activeDemoPersonaId?: string;
  authenticated: boolean;
  profile: StudentProfile;
  skills: StudentSkill[];
  careerGoal: CareerGoal;
  careerRecommendations: CareerRecommendation[];
  roadmap: CareerRoadmap;
  learningResources: LearningResource[];
  projects: StudentProject[];
  opportunities: Opportunity[];
  internships: InternshipListing[];
  identity: ProfessionalIdentity;
  messages: AgentMessage[];
}
