import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { ProjectStage } from '../data/projectBlueprints';

const STORAGE_KEY = 'stackforge_progress_v1';

export interface LessonProgressRecord {
  lessonId: string;
  trackId: string;
  completed: boolean;
  notes: string;
  lastCode: string;
}

export interface SandboxRecord {
  id: string;
  title: string;
  html: string;
  css: string;
  js: string;
  templateId: string;
  updatedLabel: string;
}

export interface AppProjectRecord {
  id: string;
  title: string;
  description: string;
  stack: string;
  stage: ProjectStage;
  checkedTasks: string[];
  notes: string;
  updatedLabel: string;
}

interface StoredState {
  lessonProgress: Record<string, LessonProgressRecord>;
  setupProgress: Record<string, boolean>;
  sandboxes: SandboxRecord[];
  projects: AppProjectRecord[];
}

const EMPTY_STATE: StoredState = {
  lessonProgress: {},
  setupProgress: {},
  sandboxes: [],
  projects: [],
};

function sanitizeSlug(value: string, maxLen: number): string {
  return value.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, maxLen) || 'item';
}

function clampText(value: string, maxLen: number): string {
  return value.slice(0, maxLen);
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return sanitizeSlug(`${prefix}-${Date.now()}-${rand}`, 80);
}

function todayLabel(): string {
  return new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function loadInitialState(): StoredState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      lessonProgress:
        parsed.lessonProgress && typeof parsed.lessonProgress === 'object'
          ? parsed.lessonProgress
          : {},
      setupProgress:
        parsed.setupProgress && typeof parsed.setupProgress === 'object'
          ? parsed.setupProgress
          : {},
      sandboxes: Array.isArray(parsed.sandboxes) ? parsed.sandboxes.slice(0, 50) : [],
      projects: Array.isArray(parsed.projects) ? parsed.projects.slice(0, 50) : [],
    };
  } catch {
    return EMPTY_STATE;
  }
}

interface StorageContextValue {
  lessonProgress: Record<string, LessonProgressRecord>;
  setupProgress: Record<string, boolean>;
  sandboxes: SandboxRecord[];
  projects: AppProjectRecord[];
  saveNotice: string | null;
  clearSaveNotice: () => void;
  saveLessonProgress: (record: LessonProgressRecord) => Promise<void>;
  toggleSetupStep: (setupId: string, groupId: string, completed: boolean) => Promise<void>;
  saveSandboxDraft: (draft: {
    id?: string;
    title: string;
    html: string;
    css: string;
    js: string;
    templateId: string;
  }) => Promise<string>;
  deleteSandboxDraft: (id: string) => Promise<void>;
  createProject: (input: {
    title: string;
    description: string;
    stack: string;
  }) => Promise<string>;
  updateProject: (
    id: string,
    patch: Partial<
      Pick<AppProjectRecord, 'title' | 'description' | 'stack' | 'stage' | 'checkedTasks' | 'notes'>
    >
  ) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  exportBackup: () => void;
  importBackup: (jsonText: string) => { ok: boolean; message: string };
  resetAllData: () => void;
}

const StorageContext = createContext<StorageContextValue | null>(null);

export function StorageProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoredState>(() => loadInitialState());
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  const clearSaveNotice = useCallback(() => setSaveNotice(null), []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      setSaveNotice('Your browser storage is full or disabled. Export a backup file to keep changes.');
    }
  }, [state]);

  const saveLessonProgress = useCallback(async (record: LessonProgressRecord) => {
    const safeId = sanitizeSlug(record.lessonId, 80);
    const safeTrack = sanitizeSlug(record.trackId, 60);
    setState((prev) => ({
      ...prev,
      lessonProgress: {
        ...prev.lessonProgress,
        [safeId]: {
          lessonId: safeId,
          trackId: safeTrack,
          completed: Boolean(record.completed),
          notes: clampText(record.notes, 4000),
          lastCode: clampText(record.lastCode, 20000),
        },
      },
    }));
  }, []);

  const toggleSetupStep = useCallback(
    async (setupId: string, _groupId: string, completed: boolean) => {
      const safeId = sanitizeSlug(setupId, 80);
      setState((prev) => ({
        ...prev,
        setupProgress: {
          ...prev.setupProgress,
          [safeId]: Boolean(completed),
        },
      }));
    },
    []
  );

  const saveSandboxDraft = useCallback(
    async (draft: {
      id?: string;
      title: string;
      html: string;
      css: string;
      js: string;
      templateId: string;
    }): Promise<string> => {
      const id = draft.id ? sanitizeSlug(draft.id, 80) : makeDocId('sandbox');
      const record: SandboxRecord = {
        id,
        title: clampText(draft.title.trim() || 'Untitled Sandbox', 120),
        html: clampText(draft.html, 30000),
        css: clampText(draft.css, 30000),
        js: clampText(draft.js, 30000),
        templateId: draft.templateId ? sanitizeSlug(draft.templateId, 60) : '',
        updatedLabel: todayLabel(),
      };
      setState((prev) => {
        const exists = prev.sandboxes.some((s) => s.id === id);
        const nextSandboxes = exists
          ? prev.sandboxes.map((s) => (s.id === id ? record : s))
          : [record, ...prev.sandboxes].slice(0, 50);
        return { ...prev, sandboxes: nextSandboxes };
      });
      return id;
    },
    []
  );

  const deleteSandboxDraft = useCallback(async (id: string) => {
    const safeId = sanitizeSlug(id, 80);
    setState((prev) => ({
      ...prev,
      sandboxes: prev.sandboxes.filter((s) => s.id !== safeId),
    }));
  }, []);

  const createProject = useCallback(
    async (input: { title: string; description: string; stack: string }): Promise<string> => {
      const id = makeDocId('project');
      const record: AppProjectRecord = {
        id,
        title: clampText(input.title.trim() || 'New App Project', 120),
        description: clampText(input.description.trim(), 1000),
        stack: clampText(input.stack.trim() || 'React + TypeScript', 120),
        stage: 'planning',
        checkedTasks: [],
        notes: '',
        updatedLabel: todayLabel(),
      };
      setState((prev) => ({
        ...prev,
        projects: [record, ...prev.projects].slice(0, 50),
      }));
      return id;
    },
    []
  );

  const updateProject = useCallback(
    async (
      id: string,
      patch: Partial<
        Pick<AppProjectRecord, 'title' | 'description' | 'stack' | 'stage' | 'checkedTasks' | 'notes'>
      >
    ) => {
      const safeId = sanitizeSlug(id, 80);
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((p) => {
          if (p.id !== safeId) return p;
          return {
            ...p,
            title: patch.title !== undefined ? clampText(patch.title.trim() || 'Untitled Project', 120) : p.title,
            description: patch.description !== undefined ? clampText(patch.description, 1000) : p.description,
            stack: patch.stack !== undefined ? clampText(patch.stack.trim() || 'React + TypeScript', 120) : p.stack,
            stage: patch.stage !== undefined ? patch.stage : p.stage,
            checkedTasks:
              patch.checkedTasks !== undefined
                ? patch.checkedTasks.map((t) => clampText(t, 80)).slice(0, 40)
                : p.checkedTasks,
            notes: patch.notes !== undefined ? clampText(patch.notes, 5000) : p.notes,
            updatedLabel: todayLabel(),
          };
        }),
      }));
    },
    []
  );

  const deleteProject = useCallback(async (id: string) => {
    const safeId = sanitizeSlug(id, 80);
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== safeId),
    }));
  }, []);

  const exportBackup = useCallback(() => {
    const payload = {
      app: 'Stackforge',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stackforge-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [state]);

  const importBackup = useCallback((jsonText: string): { ok: boolean; message: string } => {
    try {
      const parsed = JSON.parse(jsonText) as {
        app?: string;
        data?: Partial<StoredState>;
      };
      const source = parsed.data && typeof parsed.data === 'object' ? parsed.data : (parsed as Partial<StoredState>);
      if (
        typeof source !== 'object' ||
        source === null ||
        (!source.lessonProgress && !source.setupProgress && !source.sandboxes && !source.projects)
      ) {
        return { ok: false, message: 'That file does not look like a Stackforge backup.' };
      }
      setState({
        lessonProgress:
          source.lessonProgress && typeof source.lessonProgress === 'object'
            ? source.lessonProgress
            : {},
        setupProgress:
          source.setupProgress && typeof source.setupProgress === 'object'
            ? source.setupProgress
            : {},
        sandboxes: Array.isArray(source.sandboxes) ? source.sandboxes.slice(0, 50) : [],
        projects: Array.isArray(source.projects) ? source.projects.slice(0, 50) : [],
      });
      return { ok: true, message: 'Backup restored on this device.' };
    } catch {
      return { ok: false, message: 'Could not read that JSON file. Please pick an exported backup.' };
    }
  }, []);

  const resetAllData = useCallback(() => {
    setState(EMPTY_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage removal errors
    }
  }, []);

  return (
    <StorageContext.Provider
      value={{
        lessonProgress: state.lessonProgress,
        setupProgress: state.setupProgress,
        sandboxes: state.sandboxes,
        projects: state.projects,
        saveNotice,
        clearSaveNotice,
        saveLessonProgress,
        toggleSetupStep,
        saveSandboxDraft,
        deleteSandboxDraft,
        createProject,
        updateProject,
        deleteProject,
        exportBackup,
        importBackup,
        resetAllData,
      }}
    >
      {children}
    </StorageContext.Provider>
  );
}

export function useStorage(): StorageContextValue {
  const ctx = useContext(StorageContext);
  if (!ctx) throw new Error('useStorage must be used inside StorageProvider');
  return ctx;
}
