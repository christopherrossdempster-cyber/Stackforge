import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Play,
  RotateCcw,
  Save,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ALL_LESSONS, type Lesson } from '../data/curriculum';
import { useStorage } from '../contexts/StorageContext';
import { CodePreviewFrame } from './CodePreviewFrame';

interface LessonStageProps {
  lesson: Lesson;
  onBack: () => void;
  onNavigateLesson: (lesson: Lesson) => void;
}

export function LessonStage({ lesson, onBack, onNavigateLesson }: LessonStageProps) {
  const { lessonProgress, saveLessonProgress } = useStorage();
  const saved = lessonProgress[lesson.id];

  const [code, setCode] = useState(saved?.lastCode || lesson.starterCode);
  const [notes, setNotes] = useState(saved?.notes || '');
  const [completed, setCompleted] = useState(Boolean(saved?.completed));
  const [runId, setRunId] = useState(1);
  const [logs, setLogs] = useState<{ kind: 'log' | 'error'; text: string }[]>([]);
  const [checkResult, setCheckResult] = useState<{ passed: boolean; message: string } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  useEffect(() => {
    const nextSaved = lessonProgress[lesson.id];
    setCode(nextSaved?.lastCode || lesson.starterCode);
    setNotes(nextSaved?.notes || '');
    setCompleted(Boolean(nextSaved?.completed));
    setLogs([]);
    setCheckResult(null);
    setShowHint(false);
    setSaveMessage(null);
    setRunId((n) => n + 1);
    // Only reset editor contents when switching to a different lesson ID
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id]);

  const currentIndex = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? ALL_LESSONS[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < ALL_LESSONS.length - 1
      ? ALL_LESSONS[currentIndex + 1]
      : null;

  const handleRun = () => {
    setLogs([]);
    setRunId((n) => n + 1);
  };

  const handleReset = () => {
    setCode(lesson.starterCode);
    setLogs([]);
    setCheckResult(null);
    setRunId((n) => n + 1);
  };

  const handleCheck = () => {
    const normalized = code.toLowerCase();
    const missing = lesson.challenge.requiredTokens.filter(
      (token) => !normalized.includes(token.toLowerCase())
    );
    if (missing.length === 0) {
      setCheckResult({
        passed: true,
        message: 'Check passed — your code includes every required element for this step.',
      });
    } else {
      setCheckResult({
        passed: false,
        message: `Almost there. Missing expected piece: ${missing[0]}`,
      });
    }
  };

  const persist = async (nextCompleted: boolean, feedback: string) => {
    setSaving(true);
    setSaveMessage(null);
    try {
      await saveLessonProgress({
        lessonId: lesson.id,
        trackId: lesson.trackId,
        completed: nextCompleted,
        notes,
        lastCode: code,
      });
      setSaveMessage(feedback);
    } catch {
      setSaveMessage('Could not save on this device right now.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleComplete = async () => {
    const nextCompleted = !completed;
    setCompleted(nextCompleted);
    await persist(
      nextCompleted,
      nextCompleted ? 'Marked complete & saved on this device.' : 'Marked incomplete.'
    );
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6">
      {/* Compact top navigation bar for lesson */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Curriculum
          </button>
          <span className="text-slate-300" aria-hidden="true">
            /
          </span>
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">
              {lesson.number} {lesson.title}
            </h1>
            <p className="text-xs text-slate-500">
              {lesson.duration} ·{' '}
              {lesson.mode === 'html'
                ? 'Interactive HTML/CSS/JS'
                : lesson.mode === 'js'
                ? 'JavaScript Lab'
                : lesson.mode === 'python'
                ? 'Python Lab'
                : lesson.mode === 'sql'
                ? 'SQL Query Lab'
                : 'Guide & Checklist Lab'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => persist(completed, 'Progress & notes saved.')}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            Save draft
          </button>
          <button
            type="button"
            onClick={handleToggleComplete}
            disabled={saving}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 ${
              completed
                ? 'bg-[#ECFDF5] text-[#047857] border border-emerald-200 hover:bg-emerald-100'
                : 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {completed ? 'Completed' : 'Mark complete'}
          </button>
        </div>
      </div>

      {saveMessage && (
        <div className="mb-5 px-4 py-2.5 text-sm text-slate-700 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-between">
          <span>{saveMessage}</span>
          <button
            type="button"
            onClick={() => setSaveMessage(null)}
            className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Two-Zone Interactive Stage */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Zone (Interactive Editor & Preview ~62%) */}
        <div className="xl:col-span-7 space-y-4">
          <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0F172A]">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#162033] border-b border-[#24324B]">
              <span className="text-xs font-mono text-slate-300">
                {lesson.mode === 'html'
                  ? 'index.html'
                  : lesson.mode === 'js'
                  ? 'exercise.js'
                  : lesson.mode === 'python'
                  ? 'script.py'
                  : lesson.mode === 'sql'
                  ? 'query.sql'
                  : 'template.txt'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white rounded hover:bg-slate-700/60 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={handleRun}
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#2563EB] rounded transition-colors cursor-pointer"
                >
                  <Play className="w-3 h-3" />
                  Run code
                </button>
              </div>
            </div>
            <textarea
              aria-label="Lesson code editor"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="dark-scroll w-full h-[300px] sm:h-[330px] p-4 bg-[#0F172A] text-slate-100 font-mono text-[13px] leading-relaxed resize-y focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            />
          </div>

          {/* Live Preview Output */}
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
            <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-600">
                Live Output
              </span>
              <span className="text-xs text-slate-500 tabular-nums">
                Run #{runId}
              </span>
            </div>
            <div className="h-[260px] sm:h-[290px]">
              <CodePreviewFrame
                html={code}
                mode={lesson.mode}
                runId={runId}
                title={`Preview for ${lesson.title}`}
                onLog={(entry) => setLogs((prev) => [...prev.slice(-20), entry])}
              />
            </div>
            {logs.length > 0 && lesson.mode === 'html' && (
              <div className="border-t border-slate-200 bg-[#0F172A] px-4 py-2.5 font-mono text-xs space-y-1 max-h-28 overflow-y-auto dark-scroll">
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

        {/* Right Zone (Concept Deck, Challenge & Notes ~38%) */}
        <aside className="xl:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div>
              <p className="text-xs font-medium text-[#1D4ED8] mb-1">Lesson Objective</p>
              <p className="text-[15px] font-semibold text-slate-900 leading-relaxed">
                {lesson.objective}
              </p>
            </div>

            <div className="p-4 bg-[#EFF6FF] border border-blue-100 rounded-lg space-y-1">
              <p className="text-xs font-semibold text-[#1D4ED8]">Everyday analogy</p>
              <p className="text-sm text-slate-700 leading-relaxed">{lesson.analogy}</p>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <h2 className="text-sm font-bold text-slate-900 mb-1">How it works</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{lesson.howItWorks}</p>
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900 mb-1">Why it works this way</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{lesson.whyItWorks}</p>
              </div>
            </div>

            {lesson.keyTerms.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <h2 className="text-xs font-semibold text-slate-800">
                  Key words in this lesson
                </h2>
                <dl className="divide-y divide-slate-100">
                  {lesson.keyTerms.map((entry) => (
                    <div key={entry.term} className="py-2">
                      <dt className="text-sm font-semibold text-slate-900">{entry.term}</dt>
                      <dd className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {entry.meaning}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="space-y-4 pt-4 border-t border-slate-100">
              {lesson.concepts.map((concept) => (
                <div key={concept.heading}>
                  <h2 className="text-sm font-semibold text-slate-900 mb-1">
                    {concept.heading}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{concept.body}</p>
                </div>
              ))}
            </div>

            <div className="p-4 bg-[#F1F4F8] rounded-lg">
              <p className="text-xs font-semibold text-slate-800 mb-1">In real applications</p>
              <p className="text-sm text-slate-600 leading-relaxed">{lesson.realAppNote}</p>
            </div>
          </div>

          {/* Interactive Challenge Check */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Try this challenge</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Build it yourself first before revealing the hint — that repetition creates real fluency.
              </p>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{lesson.challenge.prompt}</p>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCheck}
                className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              >
                {lesson.challenge.checkLabel}
              </button>
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <Lightbulb className="w-4 h-4" />
                {showHint ? 'Hide hint' : 'Show hint'}
              </button>
            </div>

            {showHint && (
              <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3 font-mono">
                {lesson.challenge.hint}
              </p>
            )}

            {checkResult && (
              <div
                className={`p-3 rounded-lg text-sm border ${
                  checkResult.passed
                    ? 'bg-[#ECFDF5] border-emerald-200 text-[#047857]'
                    : 'bg-[#FFFBEB] border-amber-200 text-[#B45309]'
                }`}
              >
                {checkResult.message}
              </div>
            )}
          </div>

          {/* Personal Lesson Notes */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="lesson-notes" className="text-sm font-bold text-slate-900">
                Your Notes
              </label>
              <span className="text-xs text-slate-500 tabular-nums">
                {notes.length}/4000
              </span>
            </div>
            <textarea
              id="lesson-notes"
              value={notes}
              maxLength={4000}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Write down key takeaways, questions, or commands to remember..."
              className="w-full h-24 p-3 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white resize-y"
            />
            <button
              type="button"
              onClick={() => persist(completed, 'Notes saved.')}
              disabled={saving}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer disabled:opacity-60"
            >
              Save notes
            </button>
          </div>
        </aside>
      </div>

      {/* Footer Prev/Next lesson navigation */}
      <div className="mt-10 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
        {prevLesson ? (
          <button
            type="button"
            onClick={() => onNavigateLesson(prevLesson)}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {prevLesson.number} {prevLesson.title}
            </span>
          </button>
        ) : (
          <div />
        )}
        {nextLesson && (
          <button
            type="button"
            onClick={() => onNavigateLesson(nextLesson)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer"
          >
            <span>
              Next: {nextLesson.number} {nextLesson.title}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
