import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Dna, Plus, Sparkles, X } from 'lucide-react';
import { CAREER_BLUEPRINTS } from '../data/careerCatalog';
import { useCareer } from '../context/CareerContext';
import { AcademicStream, EducationStage, ExperienceLevel } from '../types/career';

const EDUCATION_STAGES: EducationStage[] = [
  'Class 10',
  'Class 11-12 (Intermediate)',
  'Undergraduate',
  'Postgraduate',
];

const STREAMS: AcademicStream[] = [
  'Undecided / Exploring',
  'Engineering',
  'Management',
  'Commerce',
  'Arts & Humanities',
  'Science',
  'Interdisciplinary',
];

const YEARS_BY_STAGE: Record<EducationStage, string[]> = {
  'Class 10': ['Class 10'],
  'Class 11-12 (Intermediate)': ['Class 11', 'Class 12'],
  Undergraduate: ['1st Year', '2nd Year', '3rd Year', '4th Year'],
  Postgraduate: ['1st Year PG', '2nd Year PG'],
};

const LEVELS: ExperienceLevel[] = ['Beginner', 'Exploring', 'Intermediate', 'Advanced'];

const STREAM_SKILL_PRESETS: Record<AcademicStream, string[]> = {
  'Undecided / Exploring': ['Business Storytelling', 'Excel / Spreadsheets', 'User Research', 'Product Discovery', 'SQL', 'Data Visualization'],
  Engineering: ['TypeScript / JavaScript', 'React & Frontend', 'SQL', 'Python or R', 'Git & Testing', 'APIs & Databases'],
  Management: ['Excel / Spreadsheets', 'Business Storytelling', 'Product Discovery', 'Market Research', 'User Research', 'Stakeholder Communication'],
  Commerce: ['Excel / Spreadsheets', 'Financial Modeling', 'Accounting Fundamentals', 'SQL', 'Data Visualization', 'Business Storytelling'],
  'Arts & Humanities': ['User Research', 'Qualitative Synthesis', 'Policy Research', 'UX Writing', 'Business Storytelling', 'Data Visualization'],
  Science: ['Statistics', 'Python or R', 'Experimental Design', 'Data Visualization', 'SQL', 'Technical Writing'],
  Interdisciplinary: ['Business Storytelling', 'SQL', 'User Research', 'Excel / Spreadsheets', 'Data Visualization', 'Product Discovery'],
};

const INTEREST_OPTIONS = [
  'Data Storytelling',
  'Product Strategy',
  'FinTech & Valuation',
  'User Psychology',
  'Software Building',
  'Public Policy & ESG',
  'Consulting & Case Solving',
  'Scientific Research',
];

const INDUSTRY_OPTIONS = [
  'Technology & SaaS',
  'FinTech & Finance',
  'Consulting',
  'EdTech & Media',
  'Healthcare & Biotech',
  'Public Policy & Impact',
  'E-Commerce',
];

export const OnboardingWizardPage: React.FC = () => {
  const { state, completeOnboarding, enterDemoMode } = useCareer();
  const [step, setStep] = useState(1);
  const [error, setError] = useState<string | null>(null);

  // Step 1: Personal
  const [fullName, setFullName] = useState(state.profile.fullName || '');
  const [email, setEmail] = useState(state.profile.email || '');
  const [educationStage, setEducationStage] = useState<EducationStage>(
    state.profile.educationStage || 'Undergraduate'
  );
  const [college, setCollege] = useState(state.profile.college || '');
  const [degree, setDegree] = useState(state.profile.degree || '');
  const [academicStream, setAcademicStream] = useState<AcademicStream>(state.profile.academicStream);
  const [branch, setBranch] = useState(state.profile.branch || '');
  const [currentYear, setCurrentYear] = useState(state.profile.currentYear || '2nd Year');

  // Step 2: Career
  const [interests, setInterests] = useState<string[]>(['Data Storytelling']);
  const [customInterest, setCustomInterest] = useState('');
  const [preferredCareerPaths, setPreferredCareerPaths] = useState<string[]>([
    CAREER_BLUEPRINTS[0].title,
  ]);
  const [primaryGoalTitle, setPrimaryGoalTitle] = useState<string>(CAREER_BLUEPRINTS[0].title);
  const [goalTimeline, setGoalTimeline] = useState('3 months');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>('Beginner');
  const [preferredIndustries, setPreferredIndustries] = useState<string[]>(['Technology & SaaS']);

  // Step 3: Learning
  const [knownSkills, setKnownSkills] = useState<string[]>([]);
  const [targetSkills, setTargetSkills] = useState<string[]>(['SQL', 'Data Visualization']);
  const [customSkill, setCustomSkill] = useState('');
  const [weeklyLearningHours, setWeeklyLearningHours] = useState(8);

  const toggleItem = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  const isSchoolStage =
    educationStage === 'Class 10' || educationStage === 'Class 11-12 (Intermediate)';

  const handleNext = () => {
    setError(null);
    if (step === 1) {
      if (!fullName.trim() || (!isSchoolStage && (!college.trim() || !degree.trim()))) {
        setError(
          isSchoolStage
            ? 'Please enter your full name to personalize your stream & career explorer.'
            : 'Please complete your name, college, and degree to tailor recommendations.'
        );
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (interests.length === 0) {
        setError('Pick at least one interest so CareerOS can personalize your Discovery feed.');
        return;
      }
      setStep(3);
    }
  };

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    completeOnboarding({
      fullName,
      email,
      educationStage,
      college,
      degree,
      academicStream,
      branch,
      currentYear,
      experienceLevel,
      interests,
      knownSkills,
      targetSkills,
      preferredCareerPaths,
      preferredIndustries,
      weeklyLearningHours,
      primaryGoalTitle,
      goalTimeline,
    });
  };

  const suggestedSkills = STREAM_SKILL_PRESETS[academicStream];

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#6657D9] to-[#8B7CF6] text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-[#172033]">
                Build Your Career DNA
              </h1>
              <p className="text-xs text-[#64748B]">
                Step {step} of 3 • Personalized for any college major
              </p>
            </div>
          </div>

          <button type="button" onClick={() => enterDemoMode('ananya')} className="btn-ghost text-xs">
            Skip to Demo Profile
          </button>
        </div>

        {/* Step Indicator */}
        <div className="mb-6 grid grid-cols-3 gap-2">
          {[
            { num: 1, label: 'Academic Profile' },
            { num: 2, label: 'Career Goals' },
            { num: 3, label: 'Skills & Time' },
          ].map((s) => (
            <div
              key={s.num}
              className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                step >= s.num
                  ? 'border-[#6657D9]/30 bg-[#F3F1FD] text-[#6657D9]'
                  : 'border-slate-200 bg-white text-[#64748B]'
              }`}
            >
              <span className="mr-1.5">{s.num}.</span>
              {s.label}
            </div>
          ))}
        </div>

        <form onSubmit={handleFinish} className="card-surface p-6 sm:p-8">
          {error && (
            <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-base font-bold text-[#172033]">Personal & Academic Background</h2>
                <p className="text-xs text-[#64748B]">
                  CareerOS adapts recommendations to your discipline — never forcing a single path.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">Full Name *</label>
                  <input
                    type="text"
                    className="input-field"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Riya Verma"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">Email</label>
                  <input
                    type="email"
                    className="input-field"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="riya@college.edu"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">Education Stage</label>
                  <select
                    className="input-field"
                    value={educationStage}
                    onChange={(e) => {
                      const nextStage = e.target.value as EducationStage;
                      setEducationStage(nextStage);
                      setCurrentYear(YEARS_BY_STAGE[nextStage][0]);
                      if (nextStage === 'Class 10') {
                        setAcademicStream('Undecided / Exploring');
                      }
                    }}
                  >
                    {EDUCATION_STAGES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">
                    {isSchoolStage ? 'School / Junior College' : 'College / University *'}
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder={
                      isSchoolStage
                        ? 'e.g., Kendriya Vidyalaya / Junior College'
                        : 'e.g., Delhi University / NIT / NMIMS'
                    }
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">
                    {isSchoolStage ? 'Current Board / Track (Optional)' : 'Degree *'}
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    placeholder={
                      isSchoolStage
                        ? 'e.g., CBSE Class 10 / State Intermediate'
                        : 'e.g., B.A. Economics / B.Tech / BBA / B.Sc'
                    }
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">Academic Stream</label>
                  <select
                    className="input-field"
                    value={academicStream}
                    onChange={(e) => setAcademicStream(e.target.value as AcademicStream)}
                  >
                    {STREAMS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">Branch / Specialisation</label>
                  <input
                    type="text"
                    className="input-field"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    placeholder="e.g., Psychology, Finance, Computer Science"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">Current Year / Class</label>
                  <select
                    className="input-field"
                    value={currentYear}
                    onChange={(e) => setCurrentYear(e.target.value)}
                  >
                    {YEARS_BY_STAGE[educationStage].map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-base font-bold text-[#172033]">Career Interests & Goals</h2>
                <p className="text-xs text-[#64748B]">
                  Choose a primary direction to calibrate your first Roadmap and Career Gap Radar.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">Interests *</label>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleItem(interests, setInterests, item)}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                        interests.includes(item)
                          ? 'bg-[#6657D9] text-white'
                          : 'border border-slate-200 bg-slate-50 text-[#172033] hover:border-[#8B7CF6]'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <div className="mt-2.5 flex gap-2">
                  <input
                    type="text"
                    value={customInterest}
                    onChange={(e) => setCustomInterest(e.target.value)}
                    placeholder="Add custom interest..."
                    className="input-field py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (customInterest.trim()) {
                        toggleItem(interests, setInterests, customInterest.trim());
                        setCustomInterest('');
                      }
                    }}
                    className="btn-secondary px-3 py-2 text-xs"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">Primary Career Goal</label>
                  <select
                    className="input-field"
                    value={primaryGoalTitle}
                    onChange={(e) => {
                      setPrimaryGoalTitle(e.target.value);
                      if (!preferredCareerPaths.includes(e.target.value)) {
                        setPreferredCareerPaths([...preferredCareerPaths, e.target.value]);
                      }
                    }}
                  >
                    {CAREER_BLUEPRINTS.map((bp) => (
                      <option key={bp.title} value={bp.title}>
                        {bp.title} ({bp.category})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">Target Timeline</label>
                  <select
                    className="input-field"
                    value={goalTimeline}
                    onChange={(e) => setGoalTimeline(e.target.value)}
                  >
                    <option value="3 months">3 months (Internship Sprint)</option>
                    <option value="6 months">6 months (Semester Plan)</option>
                    <option value="12 months">12 months (Placement Readiness)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">Experience Level</label>
                  <select
                    className="input-field"
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
                  >
                    {LEVELS.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">Preferred Industries</label>
                  <div className="flex flex-wrap gap-1.5">
                    {INDUSTRY_OPTIONS.map((ind) => (
                      <button
                        key={ind}
                        type="button"
                        onClick={() =>
                          toggleItem(preferredIndustries, setPreferredIndustries, ind)
                        }
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                          preferredIndustries.includes(ind)
                            ? 'bg-[#F3F1FD] text-[#6657D9] border border-[#6657D9]/40'
                            : 'border border-slate-200 bg-white text-[#64748B]'
                        }`}
                      >
                        {ind}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-base font-bold text-[#172033]">Skills & Learning Capacity</h2>
                <p className="text-xs text-[#64748B]">
                  Tell us what you already know vs what you want to learn next.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Subjects or Skills You Already Know ({academicStream} presets)
                </label>
                <div className="flex flex-wrap gap-2">
                  {suggestedSkills.map((sk) => (
                    <button
                      key={sk}
                      type="button"
                      onClick={() => toggleItem(knownSkills, setKnownSkills, sk)}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium ${
                        knownSkills.includes(sk)
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-200 bg-white text-[#172033]'
                      }`}
                    >
                      {knownSkills.includes(sk) && <CheckCircle2 className="h-3 w-3" />}
                      {sk}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">Skills You Want to Learn</label>
                <div className="flex flex-wrap gap-2">
                  {suggestedSkills
                    .filter((s) => !knownSkills.includes(s))
                    .map((sk) => (
                      <button
                        key={sk}
                        type="button"
                        onClick={() => toggleItem(targetSkills, setTargetSkills, sk)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                          targetSkills.includes(sk)
                            ? 'bg-[#6657D9] text-white'
                            : 'border border-slate-200 bg-slate-50 text-[#172033]'
                        }`}
                      >
                        {sk}
                      </button>
                    ))}
                  {targetSkills
                    .filter((s) => !suggestedSkills.includes(s))
                    .map((custom) => (
                      <span
                        key={custom}
                        className="inline-flex items-center gap-1 rounded-full bg-[#6657D9] px-3 py-1.5 text-xs font-medium text-white"
                      >
                        {custom}
                        <button
                          type="button"
                          onClick={() =>
                            setTargetSkills(targetSkills.filter((x) => x !== custom))
                          }
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                </div>

                <div className="mt-2.5 flex gap-2">
                  <input
                    type="text"
                    value={customSkill}
                    onChange={(e) => setCustomSkill(e.target.value)}
                    placeholder="Add another skill to learn..."
                    className="input-field py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (customSkill.trim()) {
                        toggleItem(targetSkills, setTargetSkills, customSkill.trim());
                        setCustomSkill('');
                      }
                    }}
                    className="btn-secondary px-3 py-2 text-xs"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold">
                    Available Learning Time per Week
                  </label>
                  <span className="badge-lavender">{weeklyLearningHours} hours / week</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={25}
                  value={weeklyLearningHours}
                  onChange={(e) => setWeeklyLearningHours(Number(e.target.value))}
                  className="mt-2 w-full accent-[#6657D9]"
                />
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="btn-secondary"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button type="button" onClick={handleNext} className="btn-primary">
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button type="submit" className="btn-primary">
                <Dna className="h-4 w-4" />
                Generate My Career DNA
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
