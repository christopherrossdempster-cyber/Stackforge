import { Check, CheckCircle2, ChevronDown, ChevronUp, Circle, Copy, Terminal } from 'lucide-react';
import { useState } from 'react';
import {
  ALL_SETUP_STEPS,
  SETUP_GUIDES,
  type CommandToken,
} from '../data/setupGuides';
import { useStorage } from '../contexts/StorageContext';

export function SetupGuidesView() {
  const { setupProgress, toggleSetupStep } = useStorage();
  const [selectedGroupId, setSelectedGroupId] = useState(SETUP_GUIDES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeToken, setActiveToken] = useState<{ stepId: string; token: CommandToken } | null>(
    null
  );
  const [primerOpen, setPrimerOpen] = useState(true);

  const selectedGroup =
    SETUP_GUIDES.find((g) => g.id === selectedGroupId) || SETUP_GUIDES[0];
  const totalDone = ALL_SETUP_STEPS.filter((s) => setupProgress[s.id]).length;
  const totalPct = Math.round((totalDone / ALL_SETUP_STEPS.length) * 100);

  const handleCopy = async (stepId: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedId(stepId);
      setTimeout(() => setCopiedId((prev) => (prev === stepId ? null : prev)), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header + overall progress */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            End-to-End Setup Guides
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-[62ch]">
            Follow practical checklists from installing Node.js on a fresh laptop to configuring
            databases, security rules, and launching your production build.
          </p>
        </div>

        <div className="w-full lg:w-72 shrink-0">
          <div className="flex items-center justify-between text-xs font-medium text-slate-600 mb-2">
            <span>Overall Setup Progress</span>
            <span className="tabular-nums">
              {totalDone}/{ALL_SETUP_STEPS.length} ({totalPct}%)
            </span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1D4ED8] transition-all duration-300"
              style={{ width: `${totalPct}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Checked steps save automatically on this device.
          </p>
        </div>
      </div>

      {/* Beginner Primer: What is a terminal? */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <button
          type="button"
          onClick={() => setPrimerOpen((v) => !v)}
          aria-expanded={primerOpen}
          className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8] mb-0.5">
              New to setup commands?
            </p>
            <h2 className="text-base font-bold text-slate-900">
              How the terminal works (and why developers use it)
            </h2>
          </div>
          {primerOpen ? (
            <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
          )}
        </button>

        {primerOpen && (
          <div className="px-6 pb-6 pt-2 border-t border-slate-100 space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed max-w-[75ch]">
              A <strong>Terminal</strong> (also called Command Prompt, PowerShell, or CLI) is
              simply a text window for asking your computer to do tasks directly — like creating a
              folder, installing a tool, or starting your app. Instead of clicking through ten
              menus, one short typed line does the exact same thing every time.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <div className="p-4 bg-[#F7F8FA] rounded-lg space-y-1">
                <p className="text-xs font-semibold text-slate-900">Where to open it</p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  On Mac press Cmd + Space and type &ldquo;Terminal&rdquo;. Inside VS Code, choose
                  Terminal → New Terminal so it opens right inside your project folder.
                </p>
              </div>
              <div className="p-4 bg-[#F7F8FA] rounded-lg space-y-1">
                <p className="text-xs font-semibold text-slate-900">How to read a command</p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  The first word is the program (like <code className="font-mono text-slate-800">git</code> or{' '}
                  <code className="font-mono text-slate-800">npm</code>). Next comes the action
                  (<code className="font-mono text-slate-800">install</code>), then optional flags
                  starting with dashes (<code className="font-mono text-slate-800">--lts</code>).
                </p>
              </div>
              <div className="p-4 bg-[#F7F8FA] rounded-lg space-y-1">
                <p className="text-xs font-semibold text-slate-900">Why copy/paste safely</p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Every command below explains what each piece does when you click the tokens under
                  the box — so you always understand what is about to run before pressing Enter.
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Group selector tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3" role="tablist" aria-label="Setup guide sections">
        {SETUP_GUIDES.map((group) => {
          const done = group.steps.filter((s) => setupProgress[s.id]).length;
          const active = group.id === selectedGroupId;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedGroupId(group.id)}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                active
                  ? 'bg-slate-900 border-slate-900 text-white'
                  : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className={active ? 'text-slate-300' : 'text-slate-500'}>
                  Guide {group.number} · {group.duration}
                </span>
                <span className={`tabular-nums font-medium ${active ? 'text-blue-300' : 'text-[#1D4ED8]'}`}>
                  {done}/{group.steps.length}
                </span>
              </div>
              <p className="text-sm font-semibold leading-snug">{group.title}</p>
            </button>
          );
        })}
      </div>

      {/* Active Guide Steps */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {selectedGroup.number}. {selectedGroup.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1">{selectedGroup.description}</p>
        </div>

        <div className="space-y-4">
          {selectedGroup.steps.map((step, idx) => {
            const done = Boolean(setupProgress[step.id]);
            const selectedToken =
              activeToken?.stepId === step.id ? activeToken.token : null;

            return (
              <article
                key={step.id}
                className={`bg-white border rounded-xl p-6 transition-colors ${
                  done ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start gap-4">
                  <button
                    type="button"
                    onClick={() => toggleSetupStep(step.id, step.groupId, !done)}
                    aria-label={done ? `Mark ${step.title} incomplete` : `Mark ${step.title} complete`}
                    className="mt-0.5 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-full"
                  >
                    {done ? (
                      <CheckCircle2 className="w-6 h-6 text-[#047857]" />
                    ) : (
                      <Circle className="w-6 h-6 text-slate-300 hover:text-[#1D4ED8] transition-colors" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0 space-y-4">
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5 tabular-nums">
                        Step {idx + 1} · {done ? 'Completed' : 'Pending'}
                      </p>
                      <h3
                        className={`text-base sm:text-lg font-bold ${
                          done ? 'text-slate-600 line-through decoration-slate-300' : 'text-slate-900'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mt-1">
                        {step.summary}
                      </p>
                    </div>

                    {step.command && (
                      <div className="space-y-2">
                        <div className="rounded-lg bg-[#0F172A] border border-slate-800 overflow-hidden">
                          <div className="flex items-center justify-between px-3.5 py-2 bg-[#162033] border-b border-[#24324B]">
                            <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                              <Terminal className="w-3.5 h-3.5" />
                              {step.commandLabel || 'Terminal command'}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopy(step.id, step.command!)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-200 hover:text-white bg-slate-700/60 hover:bg-slate-700 rounded transition-colors cursor-pointer"
                            >
                              {copiedId === step.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  Copy
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="p-3.5 text-[13px] font-mono text-slate-100 overflow-x-auto dark-scroll">
                            <code>{step.command}</code>
                          </pre>
                        </div>

                        {step.tokens && step.tokens.length > 0 && (
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-xs text-slate-500 mr-1">
                                Inspect command parts:
                              </span>
                              {step.tokens.map((token) => {
                                const isSel = selectedToken?.part === token.part;
                                return (
                                  <button
                                    key={token.part}
                                    type="button"
                                    onClick={() =>
                                      setActiveToken(isSel ? null : { stepId: step.id, token })
                                    }
                                    className={`px-2 py-1 text-xs font-mono rounded border transition-colors cursor-pointer ${
                                      isSel
                                        ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                                    }`}
                                  >
                                    {token.part}
                                  </button>
                                );
                              })}
                            </div>
                            {selectedToken && (
                              <p className="text-xs text-slate-700 bg-[#EFF6FF] border border-blue-200 rounded-lg px-3 py-2">
                                <span className="font-mono font-semibold text-[#1D4ED8]">
                                  {selectedToken.part}
                                </span>{' '}
                                — {selectedToken.meaning}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
                      <div>
                        <p className="text-xs font-semibold text-slate-800 mb-1">
                          Why this matters
                        </p>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {step.whyItMatters}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-amber-800 mb-1">
                          Common pitfall
                        </p>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {step.pitfall}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
