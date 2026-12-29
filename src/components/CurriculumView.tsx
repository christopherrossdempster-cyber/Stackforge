import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { useState } from 'react';
import {
  ALL_LESSONS,
  CURRICULUM_TRACKS,
  type Lesson,
  type Track,
} from '../data/curriculum';
import { ALL_SETUP_STEPS } from '../data/setupGuides';
import { PRACTICE_DRILLS } from '../data/practiceDrills';
import { useStorage } from '../contexts/StorageContext';
import type { ActiveTab } from './Header';
import heroCodingStudioImg from '../assets/images/hero_coding_studio_1798580109056.jpg';

interface CurriculumViewProps {
  onOpenLesson: (lesson: Lesson) => void;
  onSelectTab: (tab: ActiveTab) => void;
}

function ReactStateDiagram() {
  return (
    <div className="w-full h-full bg-[#F1F4F8] flex items-center justify-center p-6">
      <svg
        viewBox="0 0 360 240"
        className="w-full h-auto max-w-[340px]"
        role="img"
        aria-label="Unidirectional data flow diagram: User Action leads to State Update, then UI Render"
      >
        <rect x="20" y="24" width="320" height="192" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        {/* Connector lines */}
        <path
          d="M 180 78 L 180 100 M 180 144 L 180 166"
          stroke="#1D4ED8"
          strokeWidth="2"
          fill="none"
        />
        <polygon points="175,96 185,96 180,104" fill="#1D4ED8" />
        <polygon points="175,162 185,162 180,170" fill="#1D4ED8" />
        {/* Return loop */}
        <path
          d="M 284 186 C 316 186, 316 58, 284 58"
          stroke="#94A3B8"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          fill="none"
        />
        <polygon points="288,53 288,63 279,58" fill="#94A3B8" />
        {/* Nodes */}
        <rect x="82" y="42" width="196" height="36" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
        <text x="180" y="65" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="600" fontFamily="DM Sans, sans-serif">
          1. State (single source)
        </text>
        <rect x="82" y="106" width="196" height="36" rx="8" fill="#0F172A" />
        <text x="180" y="129" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="DM Sans, sans-serif">
          2. Render UI(state)
        </text>
        <rect x="82" y="170" width="196" height="36" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="180" y="193" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="600" fontFamily="DM Sans, sans-serif">
          3. User Event → setState
        </text>
      </svg>
    </div>
  );
}

function WebBasicsDiagram() {
  return (
    <div className="w-full h-full bg-[#F1F4F8] flex items-center justify-center p-6">
      <svg
        viewBox="0 0 360 240"
        className="w-full h-auto max-w-[340px]"
        role="img"
        aria-label="How a web app works: Browser connects through API to Server and Database"
      >
        <rect x="20" y="20" width="320" height="200" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="44" y="46" width="272" height="40" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
        <text x="180" y="71" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="600" fontFamily="DM Sans, sans-serif">
          Browser (What you see)
        </text>
        <line x1="180" y1="88" x2="180" y2="112" stroke="#1D4ED8" strokeWidth="1.8" />
        <polygon points="175,108 185,108 180,116" fill="#1D4ED8" />
        <rect x="44" y="118" width="128" height="74" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="108" y="149" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
          Server
        </text>
        <text x="108" y="168" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="DM Sans, sans-serif">
          Checks &amp; logic
        </text>
        <line x1="174" y1="155" x2="188" y2="155" stroke="#1D4ED8" strokeWidth="1.8" />
        <rect x="188" y="118" width="128" height="74" rx="8" fill="#0F172A" />
        <text x="252" y="149" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
          Database
        </text>
        <text x="252" y="168" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="DM Sans, sans-serif">
          Saves forever
        </text>
      </svg>
    </div>
  );
}

function PythonSqlDiagram() {
  return (
    <div className="w-full h-full bg-[#F1F4F8] flex items-center justify-center p-6">
      <svg
        viewBox="0 0 360 240"
        className="w-full h-auto max-w-[340px]"
        role="img"
        aria-label="Python for AI and automation paired with SQL for structured database tables"
      >
        <rect x="20" y="20" width="320" height="200" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="44" y="48" width="272" height="62" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
        <text x="64" y="75" fill="#1E3A8A" fontSize="13.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
          Python
        </text>
        <text x="64" y="95" fill="#1D4ED8" fontSize="11.5" fontFamily="DM Sans, sans-serif">
          AI models, automation &amp; scripts
        </text>
        <rect x="44" y="130" width="272" height="62" rx="8" fill="#0F172A" />
        <text x="64" y="157" fill="#FFFFFF" fontSize="13.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
          SQL
        </text>
        <text x="64" y="177" fill="#CBD5E1" fontSize="11.5" fontFamily="DM Sans, sans-serif">
          Querying structured database tables
        </text>
      </svg>
    </div>
  );
}

function PromptingDiagram() {
  return (
    <div className="w-full h-full bg-[#F1F4F8] flex items-center justify-center p-6">
      <svg
        viewBox="0 0 360 240"
        className="w-full h-auto max-w-[340px]"
        role="img"
        aria-label="Four-part prompt workflow leading to small code chunk and safety review"
      >
        <rect x="20" y="20" width="320" height="200" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <path d="M 180 78 L 180 99 M 180 143 L 180 164" stroke="#1D4ED8" strokeWidth="2" fill="none" />
        <polygon points="175,95 185,95 180,103" fill="#1D4ED8" />
        <polygon points="175,160 185,160 180,168" fill="#1D4ED8" />
        <rect x="64" y="42" width="232" height="36" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
        <text x="180" y="65" textAnchor="middle" fill="#1E3A8A" fontSize="12.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
          Context + Goal + Rules + Output
        </text>
        <rect x="64" y="106" width="232" height="36" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="180" y="129" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
          One Small Code Chunk
        </text>
        <rect x="64" y="170" width="232" height="36" rx="8" fill="#0F172A" />
        <text x="180" y="193" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
          Test, Review &amp; Commit
        </text>
      </svg>
    </div>
  );
}

function TrackImage({ track }: { track: Track }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (track.visualType === 'web-basics-diagram') {
    return <WebBasicsDiagram />;
  }

  if (track.visualType === 'python-sql-diagram') {
    return <PythonSqlDiagram />;
  }

  if (track.visualType === 'prompting-diagram') {
    return <PromptingDiagram />;
  }

  if (track.visualType === 'react-diagram' || !track.image || imgFailed) {
    return <ReactStateDiagram />;
  }

  return (
    <img
      src={track.image}
      alt={track.imageAlt || track.title}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className="w-full h-full object-cover"
    />
  );
}

export function CurriculumView({ onOpenLesson, onSelectTab }: CurriculumViewProps) {
  const { lessonProgress, setupProgress, projects } = useStorage();
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const completedLessonsCount = ALL_LESSONS.filter(
    (l) => lessonProgress[l.id]?.completed
  ).length;
  const completedSetupCount = ALL_SETUP_STEPS.filter(
    (s) => setupProgress[s.id]
  ).length;
  const solvedDrillsCount = PRACTICE_DRILLS.filter(
    (d) => lessonProgress[`drill-${d.id}`]?.completed
  ).length;
  const nextLesson =
    ALL_LESSONS.find((l) => !lessonProgress[l.id]?.completed) || ALL_LESSONS[0];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      {/* Asymmetric Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-sm font-medium text-[#1D4ED8] mb-3">
            Built for Absolute Beginners
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-5">
            Learn how apps really work — from zero to launch.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[54ch] mb-8">
            Plain-English explanations of what happens behind the scenes, why each tool exists,
            everyday analogies, interactive coding labs, and step-by-step setup guides — assuming
            no prior experience.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenLesson(nextLesson)}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              {completedLessonsCount > 0 ? 'Resume learning' : 'Start from zero'}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('sandbox')}
              className="inline-flex items-center px-5 py-3 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              Practice from a blank editor
            </button>
          </div>
          <p className="mt-5 text-sm text-slate-500">
            Progress, drills, notes, and drafts save automatically on this device — zero sign-in required.
          </p>
        </div>

        <div className="lg:col-span-6 min-h-[280px] lg:min-h-[380px] rounded-xl overflow-hidden bg-slate-200 border border-slate-200">
          {heroImgFailed ? (
            <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-500 text-sm p-6 text-center">
              Minimalist coding workspace with wireframe sketches and laptop
            </div>
          ) : (
            <img
              src={heroCodingStudioImg}
              alt="Sunlit software engineering desk with laptop code editor and hand-drawn app wireframes"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </section>

      {/* Full-width 4-column Progress Summary Strip */}
      <section
        aria-label="Your learning progress"
        className="grid grid-cols-2 lg:grid-cols-4 border-y border-slate-200 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 bg-white rounded-xl overflow-hidden border"
      >
        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium text-slate-500 mb-1">Lessons Completed</p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            {completedLessonsCount}
            <span className="text-base font-medium text-slate-400"> / {ALL_LESSONS.length}</span>
          </p>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium text-slate-500 mb-1">Setup Steps Done</p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            {completedSetupCount}
            <span className="text-base font-medium text-slate-400"> / {ALL_SETUP_STEPS.length}</span>
          </p>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium text-slate-500 mb-1">Blank Drills Solved</p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            {solvedDrillsCount}
            <span className="text-base font-medium text-slate-400"> / {PRACTICE_DRILLS.length}</span>
          </p>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium text-slate-500 mb-1">Active App Projects</p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            {projects.length}
          </p>
        </div>
      </section>

      {/* Structured 4-Track Curriculum */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Complete Learning Path
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              Seven progressive tracks from absolute zero through web apps, setups, Python, SQL, and effective AI prompting.
            </p>
          </div>
          <span className="text-sm text-slate-500 tabular-nums whitespace-nowrap">
            {CURRICULUM_TRACKS.length} tracks · {ALL_LESSONS.length} hands-on labs
          </span>
        </div>

        <div className="space-y-8">
          {CURRICULUM_TRACKS.map((track) => {
            const trackDone = track.lessons.filter(
              (l) => lessonProgress[l.id]?.completed
            ).length;
            const pct = Math.round((trackDone / track.lessons.length) * 100);

            return (
              <article
                key={track.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                {/* Visual column */}
                <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-200 overflow-hidden">
                  <TrackImage track={track} />
                </div>

                {/* Track header + lesson list */}
                <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <p className="text-xs font-medium text-slate-500">
                        Track {track.number} · {track.subtitle}
                      </p>
                      <span className="text-xs font-medium text-slate-600 tabular-nums">
                        {trackDone}/{track.lessons.length} completed ({pct}%)
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
                      {track.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[65ch] mb-6">
                      {track.description}
                    </p>
                  </div>

                  {/* Clean hairline-separated lesson list (no nested cards!) */}
                  <div className="border-t border-slate-200 divide-y divide-slate-100">
                    {track.lessons.map((lesson) => {
                      const done = Boolean(lessonProgress[lesson.id]?.completed);
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => onOpenLesson(lesson)}
                          className="w-full py-3.5 flex items-center justify-between gap-4 text-left group hover:bg-slate-50 -mx-2 px-2 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            {done ? (
                              <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" aria-label="Completed" />
                            ) : (
                              <Circle className="w-5 h-5 text-slate-300 group-hover:text-[#1D4ED8] shrink-0 mt-0.5 transition-colors" aria-label="Not completed" />
                            )}
                            <div className="min-w-0">
                              <p className="text-sm sm:text-[15px] font-semibold text-slate-900 group-hover:text-[#1D4ED8] transition-colors truncate">
                                {lesson.number} {lesson.title}
                              </p>
                              <p className="text-xs sm:text-sm text-slate-500 truncate">
                                {lesson.duration} · {lesson.summary}
                              </p>
                            </div>
                          </div>
                          <span className="text-xs font-medium text-slate-500 group-hover:text-[#1D4ED8] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                            {done ? 'Review' : 'Open'}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      );
                    })}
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
