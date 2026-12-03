import React, { useState } from 'react';
import {
  Bot,
  Check,
  Loader2,
  Send,
  Sparkles,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCareer } from '../context/CareerContext';

const QUICK_PROMPTS = [
  'What should I learn next?',
  'I have three months to prepare for internships.',
  'Suggest a project based on my current skills.',
  'Am I ready for internships?',
];

export const FloatingAgentDrawer: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const { state, sendAgentMessage, applyAgentAction, agentBusy } = useCareer();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || agentBusy) return;
    const msg = input;
    setInput('');
    await sendAgentMessage(msg);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open AI Career Agent"
        className="fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6657D9] to-[#8B7CF6] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#6657D9]/25 transition-transform hover:scale-[1.03] active:scale-[0.98] lg:bottom-6 lg:right-6"
      >
        <Sparkles className="h-4 w-4" />
        <span className="hidden sm:inline">Ask Career Agent</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/30 backdrop-blur-[1px]">
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3F1FD] text-[#6657D9]">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#172033]">AI Career Agent</h3>
                  <p className="text-[11px] text-[#64748B]">
                    Context-aware across your 8 modules
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate('/agent');
                  }}
                  className="btn-ghost px-2 py-1.5 text-xs"
                >
                  Full view
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close drawer"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4 bg-[#F8FAFC]">
              {state.messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    m.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      m.role === 'user'
                        ? 'bg-[#6657D9] text-white'
                        : 'border border-slate-200/80 bg-white text-[#172033] shadow-sm'
                    }`}
                  >
                    {m.content}
                    {m.role === 'assistant' && m.isDemoResponse && (
                      <span className="mt-2 block text-[10px] font-medium text-[#64748B]">
                        Demonstration AI response (connect GEMINI_API_KEY on server for live Gemini)
                      </span>
                    )}
                  </div>

                  {m.proposedActions && m.proposedActions.length > 0 && (
                    <div className="mt-2 flex max-w-[90%] flex-col gap-1.5">
                      {m.proposedActions.map((act) => (
                        <button
                          key={act.id}
                          type="button"
                          disabled={act.applied}
                          onClick={() => applyAgentAction(m.id, act.id)}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                            act.applied
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                              : 'border-[#6657D9]/30 bg-[#F3F1FD] text-[#6657D9] hover:bg-[#E5E0FA]'
                          }`}
                        >
                          <div>
                            <div className="font-semibold">{act.label}</div>
                            <div className="text-[11px] opacity-80">{act.description}</div>
                          </div>
                          {act.applied ? (
                            <Check className="h-4 w-4 shrink-0" />
                          ) : (
                            <span className="shrink-0 rounded-lg bg-[#6657D9] px-2 py-0.5 text-[10px] font-semibold text-white">
                              Apply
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
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#6657D9]" />
                  Analyzing your CareerOS workspace...
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 bg-white p-3">
              <div className="mb-2 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((qp) => (
                  <button
                    key={qp}
                    type="button"
                    disabled={agentBusy}
                    onClick={() => sendAgentMessage(qp)}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-[#172033] hover:border-[#8B7CF6] hover:bg-[#F3F1FD] hover:text-[#6657D9]"
                  >
                    {qp}
                  </button>
                ))}
              </div>
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about skills, projects, or internships..."
                  className="input-field py-2 text-xs"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || agentBusy}
                  aria-label="Send message"
                  className="btn-primary px-3 py-2"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
