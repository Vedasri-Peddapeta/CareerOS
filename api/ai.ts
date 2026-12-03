import { GoogleGenAI } from '@google/genai';

declare const process: { env: Record<string, string | undefined> };

type AIAction =
  | 'career_discover'
  | 'career_dna'
  | 'roadmap_generate'
  | 'skill_gap'
  | 'project_suggest'
  | 'resume_assist'
  | 'interview_prep'
  | 'career_agent';

interface AIRequestBody {
  action: AIAction;
  context: Record<string, unknown>;
  prompt?: string;
}

const SYSTEM_PROMPTS: Record<AIAction, string> = {
  career_discover:
    'You are CareerOS Discovery Engine. Recommend 3 personalized career paths suited to the student academic stream (Engineering, Management, Commerce, Arts & Humanities, Science, or Interdisciplinary), skills, and interests. Return strict JSON: {"recommendations":[{"title":"","category":"","matchScore":85,"description":"","requiredSkills":[],"typicalResponsibilities":[],"learningPath":[],"fitReason":""}]}.',
  career_dna:
    'You are CareerOS Career DNA Synthesizer. Return strict JSON summarizing strengths and focus areas based strictly on provided profile data: {"strengths":[],"focusAreas":[],"summaryNote":""}.',
  roadmap_generate:
    'You are CareerOS Roadmap Architect. Generate a 4-6 task milestone plan tailored to the student career goal, missing skills, and weekly study hours. Return strict JSON: {"shortTermGoal":"","longTermGoal":"","tasks":[{"weekNumber":1,"title":"","description":"","taskType":"learning","relatedSkill":"","priority":"high","estimatedHours":4}]}.',
  skill_gap:
    'You are CareerOS Skill Gap Analyst. Compare current student skills with target career skills and return strict JSON: {"priorityMissingSkills":[],"recommendedNextActions":[]}.',
  project_suggest:
    'You are CareerOS Project Mentor. Suggest 2 realistic portfolio projects aligned with the student academic background and target career. Return strict JSON: {"projects":[{"title":"","summary":"","difficulty":"Intermediate","toolsAndTech":[],"alignedSkills":[],"milestones":[""],"impactStatement":""}]}.',
  resume_assist:
    'You are CareerOS Professional Identity Coach. Improve the student headline, bio, elevator pitch, and provide 3 concrete resume improvement suggestions. Return strict JSON: {"headline":"","summaryBio":"","elevatorPitch":"","resumeSuggestions":[]}.',
  interview_prep:
    'You are CareerOS Interview Coach. Provide tailored interview preparation feedback and 3 role-specific practice questions with brief answering frameworks. Return strict JSON: {"feedback":"","questions":[{"question":"","framework":""}]}.',
  career_agent:
    'You are CareerOS Agent, the central contextual intelligence connecting Discover, Roadmap, Learn & Upskill, Build & Showcase, Opportunities, Internships & Jobs, and Professional Identity. Be concise, specific to the student data provided, never invent completed work, and optionally propose 1-2 actionable workspace updates. Return strict JSON: {"reply":"","proposedActions":[{"type":"add_roadmap_task|add_target_skill|add_project|switch_career_goal|update_resume_headline","label":"","description":"","payload":{"title":"","weekNumber":2,"taskType":"learning","relatedSkill":"","skillName":"","goalTitle":"","timeline":"3 months","headline":"","summary":"","difficulty":"Intermediate","toolsAndTech":[],"alignedSkills":[]}}]}.',
};

export default async function handler(req: { method?: string; body?: AIRequestBody }, res: {
  status: (code: number) => { json: (data: unknown) => void };
}) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(200).json({
      configured: false,
      message: 'GEMINI_API_KEY is not configured on the server; client demonstration fallback active.',
    });
    return;
  }

  const body = req.body;
  if (!body || !body.action || !SYSTEM_PROMPTS[body.action]) {
    res.status(400).json({ error: 'Invalid AI action' });
    return;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

    const userContent = JSON.stringify({
      instruction: body.prompt || 'Generate structured CareerOS guidance for this student.',
      studentContext: body.context,
    });

    const response = await ai.models.generateContent({
      model,
      contents: userContent,
      config: {
        systemInstruction: SYSTEM_PROMPTS[body.action],
        responseMimeType: 'application/json',
        temperature: 0.4,
      },
    });

    const text = response.text ?? '{}';
    const parsed = JSON.parse(text);

    res.status(200).json({
      configured: true,
      data: parsed,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gemini request failed';
    res.status(502).json({
      configured: true,
      error: message,
    });
  }
}
