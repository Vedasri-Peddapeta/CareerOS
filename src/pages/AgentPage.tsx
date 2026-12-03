import React, { useState } from 'react';
import {
  Bot,
  Check,
  Dna,
  Loader2,
  Send,
  Sparkles,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';

const STARTER_PROMPTS = [
  'Should I pick Science, Commerce, or Humanities after Class 10?',
  'I want to become a data analyst.',
  'I have three months to prepare for internships.',
  'What should I learn next?',
  'Suggest a project based on my current skills.',
  'I completed my project. What should I do now?',
  'Am I ready for internships?',
];

export const AgentPage: React.FC = () => {
  const {
    state,
    careerDNA,
    careerGapRadar,
    sendAgentMessage,
    applyAgentAction,
    agentBusy,
  } = useCareer();

  const [input, setInput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || agentBusy) return;
    const msg = input;
    setInput('');
    await sendAgentMessage(msg);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-[#6657D9]" />
            <h1 className="text-2xl font-extrabold tracking-tight text-[#172033]">
              AI Career Agent
            </h1>
          </div>
          <p className="mt-1 text-sm text-[#64748B]">
            Central intelligence connected to your academic profile, skills, roadmap, projects, and Career DNA.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Context Sidebar */}
        <div className="space-y-4 lg:col-span-4">
          <div className="card-surface p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#172033]">Live Student Context</h2>
              <span className="inline-flex items-center gap-1 badge-lavender">
                <Dna className="h-3 w-3" />
                {careerDNA.overallScore}/100
              </span>
            </div>
            <div className="mt-3 space-y-2.5 text-xs">
              <div>
                <span className="text-[#64748B]">Academic Track: </span>
                <span className="font-semibold text-[#172033]">
                  {state.profile.academicStream} ({state.profile.currentYear})
                </span>
              </div>
              <div>
                <span className="text-[#64748B]">Primary Goal: </span>
                <span className="font-semibold text-[#6657D9]">{state.careerGoal.title}</span>
              </div>
              <div>
                <span className="text-[#64748B]">Skill Gaps: </span>
                <span className="font-medium text-[#172033]">
                  {careerGapRadar.missingSkills.join(', ') || 'All covered'}
                </span>
              </div>
              <div>
                <span className="text-[#64748B]">Roadmap: </span>
                <span className="font-medium text-[#172033]">
                  {state.roadmap.tasks.filter((t) => t.status === 'completed').length}/
                  {state.roadmap.tasks.length} milestones done
                </span>
              </div>
            </div>
          </div>

          <div className="card-surface p-5">
            <h2 className="text-sm font-bold text-[#172033]">Try Contextual Prompts</h2>
            <div className="mt-3 flex flex-col gap-2">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={agentBusy}
                  onClick={() => sendAgentMessage(prompt)}
                  className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2 text-left text-xs font-medium text-[#172033] transition-colors hover:border-[#8B7CF6] hover:bg-[#F3F1FD] hover:text-[#6657D9]"
                >
                  “{prompt}”
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="card-surface flex h-[640px] flex-col overflow-hidden lg:col-span-8">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#6657D9]" />
              <span className="text-xs font-bold text-[#172033]">
                Contextual CareerOS Session
              </span>
            </div>
            <span className="text-[11px] text-[#64748B]">
              Proposes one-click updates across modules
            </span>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto bg-[#F8FAFC] p-5">
            {state.messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#6657D9] text-white'
                      : 'border border-slate-200/80 bg-white text-[#172033] shadow-sm'
                  }`}
                >
                  {msg.content}
                  {msg.role === 'assistant' && msg.isDemoResponse && (
                    <span className="mt-2 block border-t border-slate-100 pt-1.5 text-[11px] text-[#64748B]">
                      Demonstration AI response — configure server-side GEMINI_API_KEY in .env for live Google Gemini responses.
                    </span>
                  )}
                </div>

                {msg.proposedActions && msg.proposedActions.length > 0 && (
                  <div className="mt-2.5 flex max-w-[85%] flex-col gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Proposed Workspace Updates (Requires Your Approval)
                    </span>
                    {msg.proposedActions.map((act) => (
                      <button
                        key={act.id}
                        type="button"
                        disabled={act.applied}
                        onClick={() => applyAgentAction(msg.id, act.id)}
                        className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-xs transition-all ${
                          act.applied
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            : 'border-[#6657D9]/30 bg-[#F3F1FD] text-[#6657D9] hover:bg-[#E5E0FA]'
                        }`}
                      >
                        <div>
                          <div className="font-bold">{act.label}</div>
                          <div className="text-[11px] opacity-85">{act.description}</div>
                        </div>
                        {act.applied ? (
                          <span className="inline-flex items-center gap-1 font-semibold">
                            <Check className="h-4 w-4" />
                            Applied
                          </span>
                        ) : (
                          <span className="shrink-0 rounded-lg bg-[#6657D9] px-3 py-1 text-[11px] font-semibold text-white">
                            Approve & Apply
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {agentBusy && (
              <div className="flex items-center gap-2 text-xs text-[#64748B]">
                <Loader2 className="h-4 w-4 animate-spin text-[#6657D9]" />
                Synthesizing personalized recommendations...
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-4"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask CareerOS Agent about your skills, projects, roadmap, or readiness..."
              className="input-field"
            />
            <button
              type="submit"
              disabled={!input.trim() || agentBusy}
              className="btn-primary px-5 py-2.5"
            >
              <Send className="h-4 w-4" />
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
