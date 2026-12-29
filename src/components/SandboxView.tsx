import { Play, Plus, RotateCcw, Save, Terminal, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { SANDBOX_TEMPLATES, type SandboxTemplate } from '../data/sandboxTemplates';
import { useStorage, type SandboxRecord } from '../contexts/StorageContext';
import { CodePreviewFrame } from './CodePreviewFrame';
import { PromptBuilder } from './PromptBuilder';
import { PracticeDrills } from './PracticeDrills';

type EditorFile = 'html' | 'css' | 'js';
export type SandboxMode = 'drills' | 'code' | 'prompts';

export function SandboxView({ initialMode = 'drills' }: { initialMode?: SandboxMode }) {
  const { sandboxes, saveSandboxDraft, deleteSandboxDraft } = useStorage();
  const [workspaceMode, setWorkspaceMode] = useState<SandboxMode>(initialMode);

  const initial = SANDBOX_TEMPLATES[0];
  const [activeDraftId, setActiveDraftId] = useState<string | undefined>(undefined);
  const [title, setTitle] = useState(initial.title);
  const [templateId, setTemplateId] = useState(initial.id);
  const [html, setHtml] = useState(initial.html);
  const [css, setCss] = useState(initial.css);
  const [js, setJs] = useState(initial.js);
  const [fileTab, setFileTab] = useState<EditorFile>('html');
  const [runId, setRunId] = useState(1);
  const [logs, setLogs] = useState<{ kind: 'log' | 'error'; text: string }[]>([]);
  const [consoleOpen, setConsoleOpen] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const loadTemplate = (tpl: SandboxTemplate) => {
    setActiveDraftId(undefined);
    setTitle(tpl.title);
    setTemplateId(tpl.id);
    setHtml(tpl.html);
    setCss(tpl.css);
    setJs(tpl.js);
    setLogs([]);
    setRunId((n) => n + 1);
    setNotice(null);
  };

  const loadSavedDraft = (draft: SandboxRecord) => {
    setActiveDraftId(draft.id);
    setTitle(draft.title);
    setTemplateId(draft.templateId);
    setHtml(draft.html);
    setCss(draft.css);
    setJs(draft.js);
    setLogs([]);
    setRunId((n) => n + 1);
    setNotice(null);
  };

  const handleRun = () => {
    setLogs([]);
    setRunId((n) => n + 1);
  };

  const handleSave = async () => {
    setSaving(true);
    setNotice(null);
    try {
      const savedId = await saveSandboxDraft({
        id: activeDraftId,
        title,
        html,
        css,
        js,
        templateId,
      });
      setActiveDraftId(savedId);
      setNotice('Draft saved on this device.');
    } catch {
      setNotice('Could not save draft right now.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteSandboxDraft(id);
    if (activeDraftId === id) {
      setActiveDraftId(undefined);
    }
  };

  const activeCode = fileTab === 'html' ? html : fileTab === 'css' ? css : js;
  const setActiveCode = (value: string) => {
    if (fileTab === 'html') setHtml(value);
    else if (fileTab === 'css') setCss(value);
    else setJs(value);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {workspaceMode === 'drills'
              ? 'Blank-Slate Practice Drills'
              : workspaceMode === 'code'
              ? 'Live Code Sandbox'
              : 'Code Chunk Prompt Builder'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            {workspaceMode === 'drills'
              ? 'Start from an empty editor, pass automated checks, and unlock hints one step at a time.'
              : workspaceMode === 'code'
              ? 'Experiment with real HTML, CSS, and JavaScript, inspect console output, and save drafts.'
              : 'Assemble clear 4-part prompts to get small, reliable code chunks you can test and understand.'}
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setWorkspaceMode('drills')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              workspaceMode === 'drills'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Practice Drills
          </button>
          <button
            type="button"
            onClick={() => setWorkspaceMode('code')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              workspaceMode === 'code'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Code Sandbox
          </button>
          <button
            type="button"
            onClick={() => setWorkspaceMode('prompts')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              workspaceMode === 'prompts'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Prompt Builder
          </button>
        </div>
      </div>

      {workspaceMode === 'drills' ? (
        <PracticeDrills />
      ) : workspaceMode === 'prompts' ? (
        <PromptBuilder />
      ) : (
        <>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={title}
            maxLength={120}
            onChange={(e) => setTitle(e.target.value)}
            aria-label="Sandbox draft title"
            placeholder="Draft title..."
            className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 w-52"
          />
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4" />
            Run
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : activeDraftId ? 'Update draft' : 'Save draft'}
          </button>
          <button
            type="button"
            onClick={() => loadTemplate(SANDBOX_TEMPLATES[3])}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-200/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            New blank
          </button>
        </div>

      {notice && (
        <div className="px-4 py-2.5 text-sm bg-blue-50 border border-blue-200 text-slate-800 rounded-lg flex items-center justify-between gap-4">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Template Switcher */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 mr-1">Starter templates:</span>
        {SANDBOX_TEMPLATES.map((tpl) => (
          <button
            key={tpl.id}
            type="button"
            onClick={() => loadTemplate(tpl)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              templateId === tpl.id && !activeDraftId
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {tpl.title}
          </button>
        ))}
      </div>

      {/* Main Split Editor + Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Code Editor */}
        <div className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-800 bg-[#0F172A] flex flex-col">
          <div className="flex items-center justify-between px-3 py-2 bg-[#162033] border-b border-[#24324B]">
            <div className="flex items-center gap-1" role="tablist" aria-label="Sandbox file tabs">
              {(['html', 'css', 'js'] as EditorFile[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={fileTab === tab}
                  onClick={() => setFileTab(tab)}
                  className={`px-3 py-1 text-xs font-mono rounded transition-colors cursor-pointer ${
                    fileTab === tab
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab === 'html' ? 'index.html' : tab === 'css' ? 'styles.css' : 'script.js'}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                const match = SANDBOX_TEMPLATES.find((t) => t.id === templateId) || initial;
                loadTemplate(match);
              }}
              className="inline-flex items-center gap-1 px-2 py-1 text-xs text-slate-400 hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
          <textarea
            aria-label={`${fileTab.toUpperCase()} editor`}
            value={activeCode}
            onChange={(e) => setActiveCode(e.target.value)}
            spellCheck={false}
            className="dark-scroll w-full flex-1 min-h-[420px] p-4 bg-[#0F172A] text-slate-100 font-mono text-[13px] leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
          />
        </div>

        {/* Preview + Console */}
        <div className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col">
          <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600">Preview</span>
            <button
              type="button"
              onClick={() => setConsoleOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              Console ({logs.length})
            </button>
          </div>
          <div className="flex-1 min-h-[340px]">
            <CodePreviewFrame
              html={html}
              css={css}
              js={js}
              mode="html"
              runId={runId}
              title={`Sandbox preview: ${title}`}
              onLog={(entry) => setLogs((prev) => [...prev.slice(-30), entry])}
            />
          </div>
          {consoleOpen && (
            <div className="h-32 border-t border-slate-200 bg-[#0F172A] px-4 py-2.5 overflow-y-auto dark-scroll font-mono text-xs">
              {logs.length === 0 ? (
                <p className="text-slate-500">Console output will appear here when you run code.</p>
              ) : (
                logs.map((entry, idx) => (
                  <div
                    key={idx}
                    className={`py-0.5 ${
                      entry.kind === 'error' ? 'text-red-300' : 'text-slate-200'
                    }`}
                  >
                    {entry.kind === 'error' ? 'Error: ' : '› '}
                    {entry.text}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Saved Drafts List */}
      <section className="pt-4 border-t border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900">Saved Drafts</h2>
          <span className="text-xs text-slate-500 tabular-nums">{sandboxes.length} saved</span>
        </div>

        {sandboxes.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-600">
            No saved drafts yet. Edit any template above and click Save draft to keep your work.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sandboxes.map((draft) => (
              <div
                key={draft.id}
                className={`bg-white border rounded-xl p-4 flex items-center justify-between gap-3 ${
                  activeDraftId === draft.id ? 'border-[#1D4ED8]' : 'border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => loadSavedDraft(draft)}
                  className="text-left min-w-0 flex-1 cursor-pointer"
                >
                  <p className="text-sm font-semibold text-slate-900 truncate hover:text-[#1D4ED8]">
                    {draft.title}
                  </p>
                  <p className="text-xs text-slate-500">Updated {draft.updatedLabel}</p>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(draft.id)}
                  aria-label={`Delete ${draft.title}`}
                  className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
      </>
      )}
    </div>
  );
}
