import {
  CheckCircle2,
  Circle,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  STANDARD_PROJECT_PHASES,
  STARTER_BLUEPRINTS,
  type ProjectBlueprint,
  type ProjectStage,
} from '../data/projectBlueprints';
import { useStorage, type AppProjectRecord } from '../contexts/StorageContext';

const STAGES: { id: ProjectStage; label: string }[] = [
  { id: 'planning', label: 'Planning' },
  { id: 'coding', label: 'Coding' },
  { id: 'setup', label: 'Setup' },
  { id: 'deployed', label: 'Deployed' },
];

const TOTAL_TASKS = STANDARD_PROJECT_PHASES.reduce((acc, p) => acc + p.tasks.length, 0);

function ArchitectureFlow() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-5">
        <h2 className="text-base font-bold text-slate-900">
          How a real web application connects
        </h2>
        <span className="text-xs text-slate-500">From browser click to persisted record</span>
      </div>
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 880 120"
          className="w-full min-w-[640px] h-auto"
          role="img"
          aria-label="Architecture diagram: Browser UI sends requests through Authentication and API Server to Database and Hosting"
        >
          {[
            { x: 10, title: 'Browser UI', sub: 'React + Tailwind' },
            { x: 188, title: 'Auth Layer', sub: 'Verified Sign-In' },
            { x: 366, title: 'API / Logic', sub: 'Validation & Routes' },
            { x: 544, title: 'Database', sub: 'Rules & Storage' },
            { x: 722, title: 'Production Host', sub: 'Env Vars & HTTPS' },
          ].map((node, i) => (
            <g key={node.title}>
              <rect
                x={node.x}
                y={22}
                width={148}
                height={76}
                rx={10}
                fill={i === 0 ? '#EFF6FF' : i === 3 ? '#0F172A' : '#F8FAFC'}
                stroke={i === 0 ? '#1D4ED8' : i === 3 ? '#0F172A' : '#CBD5E1'}
                strokeWidth="1.2"
              />
              <text
                x={node.x + 74}
                y={54}
                textAnchor="middle"
                fill={i === 3 ? '#FFFFFF' : '#0F172A'}
                fontSize="13.5"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {node.title}
              </text>
              <text
                x={node.x + 74}
                y={75}
                textAnchor="middle"
                fill={i === 3 ? '#CBD5E1' : '#64748B'}
                fontSize="11.5"
                fontFamily="DM Sans, sans-serif"
              >
                {node.sub}
              </text>
              {i < 4 && (
                <>
                  <line
                    x1={node.x + 150}
                    y1={60}
                    x2={node.x + 174}
                    y2={60}
                    stroke="#1D4ED8"
                    strokeWidth="1.8"
                  />
                  <polygon
                    points={`${node.x + 170},55 ${node.x + 178},60 ${node.x + 170},65`}
                    fill="#1D4ED8"
                  />
                </>
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export function ProjectsView() {
  const { projects, createProject, updateProject, deleteProject } = useStorage();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [stack, setStack] = useState('React + TypeScript + Firestore');
  const [noteDraft, setNoteDraft] = useState<Record<string, string>>({});
  const [savingNoteId, setSavingNoteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const activeProject: AppProjectRecord | null =
    projects.find((p) => p.id === selectedId) || projects[0] || null;

  const handleStartBlueprint = async (bp: ProjectBlueprint) => {
    const id = await createProject({
      title: bp.title,
      description: bp.description,
      stack: bp.stack,
    });
    setSelectedId(id);
    setFeedback(`Started "${bp.title}" and saved on this device.`);
  };

  const handleCreateCustom = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const id = await createProject({ title, description, stack });
    setSelectedId(id);
    setTitle('');
    setDescription('');
    setStack('React + TypeScript + Firestore');
    setShowCreate(false);
    setFeedback('Custom project created and saved on this device.');
  };

  const handleToggleTask = async (project: AppProjectRecord, taskId: string) => {
    const has = project.checkedTasks.includes(taskId);
    const next = has
      ? project.checkedTasks.filter((t) => t !== taskId)
      : [...project.checkedTasks, taskId];
    await updateProject(project.id, { checkedTasks: next });
  };

  const handleSaveNotes = async (project: AppProjectRecord) => {
    setSavingNoteId(project.id);
    const value = noteDraft[project.id] ?? project.notes;
    await updateProject(project.id, { notes: value });
    setSavingNoteId(null);
    setFeedback('Architecture notes saved on this device.');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Real Application Blueprints
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-[60ch]">
            Take one real project from idea to deployed URL using the same phased workflow real
            engineering teams follow.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {showCreate ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showCreate ? 'Cancel' : 'New project'}
        </button>
      </div>

      {feedback && (
        <div className="px-4 py-2.5 text-sm bg-blue-50 border border-blue-200 text-slate-800 rounded-lg flex items-center justify-between gap-3">
          <span>{feedback}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Custom Project Form */}
      {showCreate && (
        <form
          onSubmit={handleCreateCustom}
          className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
        >
          <h2 className="text-lg font-bold text-slate-900">Plan your own application</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-700">Project title</span>
              <input
                required
                maxLength={120}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Weekend Trip Planner"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-700">Planned stack</span>
              <input
                required
                maxLength={120}
                value={stack}
                onChange={(e) => setStack(e.target.value)}
                placeholder="React + TypeScript + Firestore"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </label>
          </div>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-slate-700">What problem does it solve?</span>
            <textarea
              maxLength={1000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="A brief summary of what users will do in version 1..."
              className="w-full h-20 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </label>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
            >
              Create project plan
            </button>
          </div>
        </form>
      )}

      {/* Visual Architecture Reference */}
      <ArchitectureFlow />

      {/* Active Projects Workspace */}
      {projects.length > 0 && activeProject && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar list */}
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-semibold text-slate-500 px-1 mb-2">
              Your Active Projects ({projects.length})
            </p>
            {projects.map((proj) => {
              const isSelected = proj.id === activeProject.id;
              const pct = Math.round((proj.checkedTasks.length / TOTAL_TASKS) * 100);
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedId(proj.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-sm font-semibold truncate">{proj.title}</span>
                    <span
                      className={`text-xs tabular-nums shrink-0 ${
                        isSelected ? 'text-blue-300' : 'text-[#1D4ED8]'
                      }`}
                    >
                      {pct}%
                    </span>
                  </div>
                  <p className={`text-xs truncate ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    {proj.stage.charAt(0).toUpperCase() + proj.stage.slice(1)} · {proj.stack}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected project detail */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-5 border-b border-slate-200">
              <div className="min-w-0">
                <p className="text-xs text-slate-500 mb-1">
                  {activeProject.stack} · Updated {activeProject.updatedLabel}
                </p>
                <h2 className="text-2xl font-bold text-slate-900">{activeProject.title}</h2>
                {activeProject.description && (
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {activeProject.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  deleteProject(activeProject.id);
                  setSelectedId(null);
                }}
                aria-label={`Delete ${activeProject.title}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Remove
              </button>
            </div>

            {/* Stage Selector */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700">Current stage</p>
              <div className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
                {STAGES.map((stage) => {
                  const isActive = activeProject.stage === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => updateProject(activeProject.id, { stage: stage.id })}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {stage.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Phased Checklist */}
            <div className="space-y-6">
              {STANDARD_PROJECT_PHASES.map((phase) => (
                <div key={phase.id} className="space-y-2.5">
                  <h3 className="text-sm font-bold text-slate-900">{phase.label}</h3>
                  <div className="divide-y divide-slate-100 border-t border-slate-100">
                    {phase.tasks.map((task) => {
                      const done = activeProject.checkedTasks.includes(task.id);
                      return (
                        <button
                          key={task.id}
                          type="button"
                          onClick={() => handleToggleTask(activeProject, task.id)}
                          className="w-full py-2.5 flex items-center gap-3 text-left group cursor-pointer"
                        >
                          {done ? (
                            <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-300 group-hover:text-[#1D4ED8] shrink-0 transition-colors" />
                          )}
                          <span
                            className={`text-sm ${
                              done ? 'text-slate-400 line-through' : 'text-slate-700'
                            }`}
                          >
                            {task.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Architecture Notes */}
            <div className="pt-5 border-t border-slate-200 space-y-3">
              <label
                htmlFor="project-notes"
                className="block text-sm font-bold text-slate-900"
              >
                Architecture &amp; Setup Notes
              </label>
              <textarea
                id="project-notes"
                maxLength={5000}
                value={noteDraft[activeProject.id] ?? activeProject.notes}
                onChange={(e) =>
                  setNoteDraft((prev) => ({
                    ...prev,
                    [activeProject.id]: e.target.value,
                  }))
                }
                placeholder="Record database field ideas, API endpoints, deployment URLs, or blockers..."
                className="w-full h-24 p-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white resize-y"
              />
              <button
                type="button"
                onClick={() => handleSaveNotes(activeProject)}
                disabled={savingNoteId === activeProject.id}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer disabled:opacity-60"
              >
                <Save className="w-3.5 h-3.5" />
                {savingNoteId === activeProject.id ? 'Saving...' : 'Save notes'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Starter Blueprint Gallery */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Start from a Proven Blueprint</h2>
          <p className="text-sm text-slate-600 mt-1">
            Pick a realistic first application to practice every layer from UI coding through setup and launch.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STARTER_BLUEPRINTS.map((bp) => (
            <article
              key={bp.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs text-slate-500 mb-1.5">
                  {bp.difficulty} · {bp.timeEstimate} · {bp.stack}
                </p>
                <h3 className="text-lg font-bold text-slate-900 mb-1.5">{bp.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{bp.description}</p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => handleStartBlueprint(bp)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#1D4ED8] bg-[#EFF6FF] hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Start this build
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
