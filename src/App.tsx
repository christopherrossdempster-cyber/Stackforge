/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { StorageProvider, useStorage } from './contexts/StorageContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header, type ActiveTab } from './components/Header';
import { BackupModal } from './components/BackupModal';
import { CurriculumView } from './components/CurriculumView';
import { LessonStage } from './components/LessonStage';
import { SandboxView } from './components/SandboxView';
import { SetupGuidesView } from './components/SetupGuidesView';
import { ProjectsView } from './components/ProjectsView';
import { GlossaryView } from './components/GlossaryView';
import type { Lesson } from './data/curriculum';

function WorkspaceShell() {
  const { saveNotice, clearSaveNotice } = useStorage();
  const [activeTab, setActiveTab] = useState<ActiveTab>('curriculum');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [backupOpen, setBackupOpen] = useState(false);

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    setActiveLesson(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenLesson = (lesson: Lesson) => {
    setActiveTab('curriculum');
    setActiveLesson(lesson);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-slate-900">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenBackup={() => setBackupOpen(true)}
      />

      {saveNotice && (
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 text-sm text-amber-900">
            <span>{saveNotice}</span>
            <button
              type="button"
              onClick={clearSaveNotice}
              className="text-xs font-semibold underline cursor-pointer shrink-0"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {activeTab === 'curriculum' &&
          (activeLesson ? (
            <LessonStage
              lesson={activeLesson}
              onBack={() => setActiveLesson(null)}
              onNavigateLesson={handleOpenLesson}
            />
          ) : (
            <CurriculumView
              onOpenLesson={handleOpenLesson}
              onSelectTab={handleSelectTab}
            />
          ))}

        {activeTab === 'sandbox' && <SandboxView />}
        {activeTab === 'setup' && <SetupGuidesView />}
        {activeTab === 'projects' && <ProjectsView />}
        {activeTab === 'glossary' && <GlossaryView />}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>Stackforge · Progress saves locally on this device</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleSelectTab('curriculum')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Curriculum
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('sandbox')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Sandbox
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('setup')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Setup Guides
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('projects')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('glossary')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Glossary
            </button>
          </div>
        </div>
      </footer>

      <BackupModal open={backupOpen} onClose={() => setBackupOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StorageProvider>
        <WorkspaceShell />
      </StorageProvider>
    </ErrorBoundary>
  );
}
