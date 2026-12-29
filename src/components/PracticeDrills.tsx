import {
  CheckCircle2,
  Circle,
  Eye,
  Lightbulb,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PRACTICE_DRILLS, type PracticeDrill } from '../data/practiceDrills';
import { useStorage } from '../contexts/StorageContext';
import { CodePreviewFrame } from './CodePreviewFrame';

export function PracticeDrills() {
  const { lessonProgress, saveLessonProgress } = useStorage();

  const [activeDrillId, setActiveDrillId] = useState(PRACTICE_DRILLS[0].id);
  const drill: PracticeDrill =
    PRACTICE_DRILLS.find((d) => d.id === activeDrillId) || PRACTICE_DRILLS[0];

  const storageKey = `drill-${drill.id}`;
  const savedRecord = lessonProgress[storageKey];

  const [code, setCode] = useState(savedRecord?.lastCode || '');
  const [hintsShown, setHintsShown] = useState(0);
  const [confirmReveal, setConfirmReveal] = useState(false);
  const [solutionVisible, setSolutionVisible] = useState(false);
  const [runId, setRunId] = useState(1);
  const [logs, setLogs] = useState<{ kind: 'log' | 'error'; text: string }[]>([]);
  const [checkResults, setCheckResults] = useState<
    { id: string; label: string; passed: boolean }[] | null
  >(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const rec = lessonProgress[`drill-${drill.id}`];
    setCode(rec?.lastCode || '');
    setHintsShown(0);
    setConfirmReveal(false);
    setSolutionVisible(false);
    setLogs([]);
    setCheckResults(null);
    setNotice(null);
    setRunId((n) => n + 1);
    // Only reset drill editor when switching drill ID
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drill.id]);

  const solvedCount = PRACTICE_DRILLS.filter(
    (d) => lessonProgress[`drill-${d.id}`]?.completed
  ).length;
  const isSolved = Boolean(lessonProgress[storageKey]?.completed);

  const handleRun = () => {
    setLogs([]);
    setRunId((n) => n + 1);
  };

  const handleCheck = async () => {
    setLogs([]);
    setRunId((n) => n + 1);

    const results = drill.checks.map((chk) => ({
      id: chk.id,
      label: chk.label,
      passed: chk.test(code),
    }));
    setCheckResults(results);

    const allPassed = results.every((r) => r.passed);
    if (allPassed) {
      await saveLessonProgress({
        lessonId: storageKey,
        trackId: 'practice-drills',
        completed: true,
        notes: '',
        lastCode: code,
      });
      setNotice('All checks passed — drill marked solved and saved on this device.');
    } else {
      setNotice(null);
    }
  };

  const handleClear = () => {
    setCode('');
    setCheckResults(null);
    setLogs([]);
    setRunId((n) => n + 1);
  };

  return (
    <div className="space-y-6">
      {/* Progress line */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl px-5 py-4">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            Build first, check hints second
          </p>
          <p className="text-xs text-slate-600 mt-0.5">
            Every drill starts completely empty so you build real coding muscle memory before peeking.
          </p>
        </div>
        <span className="text-sm font-semibold text-[#1D4ED8] tabular-nums whitespace-nowrap">
          {solvedCount} / {PRACTICE_DRILLS.length} drills solved
        </span>
      </div>

      {/* Main Split: Drill List + Blank Editor + Brief */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Drill Selector Column */}
        <aside className="xl:col-span-3 bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden">
          {PRACTICE_DRILLS.map((d) => {
            const active = d.id === drill.id;
            const done = Boolean(lessonProgress[`drill-${d.id}`]?.completed);
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveDrillId(d.id)}
                className={`w-full text-left px-4 py-3 flex items-start gap-2.5 transition-colors cursor-pointer ${
                  active ? 'bg-[#EFF6FF]' : 'hover:bg-slate-50'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p
                    className={`text-sm font-semibold truncate ${
                      active ? 'text-[#1D4ED8]' : 'text-slate-900'
                    }`}
                  >
                    {d.number}. {d.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {d.language.toUpperCase()} · {d.difficulty}
                  </p>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Blank Editor + Output */}
        <div className="xl:col-span-5 space-y-4">
          <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0F172A]">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#162033] border-b border-[#24324B]">
              <span className="text-xs font-mono text-slate-300">
                {drill.language === 'html'
                  ? 'index.html'
                  : drill.language === 'js'
                  ? 'drill.js'
                  : drill.language === 'python'
                  ? 'drill.py'
                  : 'query.sql'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs text-slate-300 hover:text-white rounded hover:bg-slate-700/60 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Clear
                </button>
                <button
                  type="button"
                  onClick={handleRun}
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#2563EB] rounded cursor-pointer"
                >
                  <Play className="w-3 h-3" />
                  Run
                </button>
              </div>
            </div>
            <textarea
              aria-label={`Code editor for ${drill.title}`}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              placeholder={`Write your ${drill.language.toUpperCase()} solution from scratch here...`}
              className="dark-scroll w-full h-[270px] p-4 bg-[#0F172A] text-slate-100 placeholder:text-slate-500 font-mono text-[13px] leading-relaxed resize-y focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            />
          </div>

          <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
            <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-600">Output Preview</span>
              <span className="text-xs text-slate-500 tabular-nums">Run #{runId}</span>
            </div>
            <div className="h-[210px]">
              <CodePreviewFrame
                html={code}
                mode={drill.language}
                runId={runId}
                title={`Drill preview: ${drill.title}`}
                onLog={(entry) => setLogs((prev) => [...prev.slice(-15), entry])}
              />
            </div>
            {logs.length > 0 && drill.language === 'html' && (
              <div className="border-t border-slate-200 bg-[#0F172A] px-4 py-2 font-mono text-xs space-y-1 max-h-24 overflow-y-auto dark-scroll">
                {logs.map((entry, idx) => (
                  <div
                    key={idx}
                    className={entry.kind === 'error' ? 'text-red-300' : 'text-slate-300'}
                  >
                    {entry.kind === 'error' ? 'Error: ' : '› '}
                    {entry.text}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Specification, Checks, Progressive Hints */}
        <div className="xl:col-span-4 space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <p className="text-xs font-medium text-[#1D4ED8] mb-1">
                Drill {drill.number} · {drill.language.toUpperCase()} · {isSolved ? 'Solved' : drill.difficulty}
              </p>
              <h2 className="text-lg font-bold text-slate-900">{drill.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed mt-1.5">{drill.goal}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <p className="text-xs font-semibold text-slate-800">Requirements</p>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {drill.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2">
                    <span className="text-slate-400 select-none">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={handleCheck}
              className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              Check my solution
            </button>

            {notice && (
              <div className="p-3 rounded-lg bg-[#ECFDF5] border border-emerald-200 text-xs text-[#047857] space-y-1">
                <p className="font-semibold">{notice}</p>
                <p>{drill.noteAfterSolving}</p>
              </div>
            )}

            {checkResults && (
              <div className="space-y-1.5 pt-2">
                {checkResults.map((res) => (
                  <div
                    key={res.id}
                    className={`flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-lg border ${
                      res.passed
                        ? 'bg-[#ECFDF5] border-emerald-200 text-[#047857]'
                        : 'bg-[#FFFBEB] border-amber-200 text-[#B45309]'
                    }`}
                  >
                    {res.passed ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <Circle className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{res.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Progressive Hints */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Need a nudge?</h3>
              <span className="text-xs text-slate-500 tabular-nums">
                {hintsShown}/3 hints shown
              </span>
            </div>

            {hintsShown > 0 && (
              <div className="space-y-2">
                {drill.progressiveHints.slice(0, hintsShown).map((hint, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 leading-relaxed"
                  >
                    <strong className="text-slate-900">Hint {idx + 1}:</strong> {hint}
                  </div>
                ))}
              </div>
            )}

            {hintsShown < drill.progressiveHints.length && (
              <button
                type="button"
                onClick={() => setHintsShown((n) => Math.min(3, n + 1))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                Reveal hint {hintsShown + 1}
              </button>
            )}

            <div className="pt-3 border-t border-slate-100 space-y-2">
              {!solutionVisible && !confirmReveal && (
                <button
                  type="button"
                  onClick={() => setConfirmReveal(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Stuck? View example solution
                </button>
              )}

              {confirmReveal && !solutionVisible && (
                <div className="p-3 bg-[#FFFBEB] border border-amber-200 rounded-lg space-y-2">
                  <p className="text-xs text-amber-900">
                    Try the 3 hints first if you haven’t yet — peeking too early skips the learning part.
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSolutionVisible(true);
                        setConfirmReveal(false);
                      }}
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 rounded-md cursor-pointer"
                    >
                      Show example
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReveal(false)}
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 hover:underline cursor-pointer"
                    >
                      Keep trying
                    </button>
                  </div>
                </div>
              )}

              {solutionVisible && (
                <div className="space-y-2">
                  <pre className="p-3 rounded-lg bg-[#0F172A] text-slate-200 font-mono text-[11.5px] overflow-x-auto leading-relaxed dark-scroll">
                    {drill.solutionCode}
                  </pre>
                  <button
                    type="button"
                    onClick={() => setSolutionVisible(false)}
                    className="text-xs font-medium text-slate-600 hover:underline cursor-pointer"
                  >
                    Hide example
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
