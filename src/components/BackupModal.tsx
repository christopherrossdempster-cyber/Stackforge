import { Download, RotateCcw, Upload, X } from 'lucide-react';
import { useRef, useState, type ChangeEvent } from 'react';
import { useStorage } from '../contexts/StorageContext';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
}

export function BackupModal({ open, onClose }: BackupModalProps) {
  const { exportBackup, importBackup, resetAllData, sandboxes, projects, lessonProgress, setupProgress } =
    useStorage();
  const fileRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const totalItems =
    Object.keys(lessonProgress).length +
    Object.values(setupProgress).filter(Boolean).length +
    sandboxes.length +
    projects.length;

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = importBackup(text);
      setStatus({ ok: result.ok, text: result.message });
    } catch {
      setStatus({ ok: false, text: 'Could not read that file.' });
    }
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="backup-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-5 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="backup-modal-title" className="text-lg font-bold text-slate-900">
              Your Progress Backup
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              Saved automatically on this device · {totalItems} saved item{totalItems === 1 ? '' : 's'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close backup panel"
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          Everything saves automatically in your browser&apos;s <code className="font-mono text-slate-800">localStorage</code> — no account or payment needed. Export a backup file anytime to keep a copy or move your progress to another device.
        </p>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => {
              exportBackup();
              setStatus({ ok: true, text: 'Backup file downloaded.' });
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export backup (.json)
          </button>

          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Import backup (.json)
          </button>
        </div>

        {status && (
          <div
            className={`px-3.5 py-2.5 rounded-lg text-xs font-medium border ${
              status.ok
                ? 'bg-[#ECFDF5] border-emerald-200 text-[#047857]'
                : 'bg-[#FFFBEB] border-amber-200 text-[#B45309]'
            }`}
          >
            {status.text}
          </div>
        )}

        <div className="pt-4 border-t border-slate-100">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-red-600 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset progress on this device
            </button>
          ) : (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg space-y-2">
              <p className="text-xs text-red-900">
                This clears all saved lessons, drills, drafts, and projects from this browser.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetAllData();
                    setConfirmReset(false);
                    setStatus({ ok: true, text: 'Device progress cleared.' });
                  }}
                  className="px-3 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-md cursor-pointer"
                >
                  Clear all data
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 hover:underline cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
