import { useState } from 'react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, RotateCcw, Eye, FileText, History as HistoryIcon } from 'lucide-react';
import { renderMarkdown } from '@/lib/markdown';
import type { PageVersion } from '@/lib/supabase';

interface Props {
  open: boolean;
  versions: PageVersion[];
  loading: boolean;
  onClose: () => void;
  onRestore: (version: PageVersion) => Promise<void>;
}

export default function VersionHistoryModal({ open, versions, loading, onClose, onRestore }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [restoring, setRestoring] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) setSelectedId(versions[0]?.id ?? null);
  }, [open, versions]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const selected = versions.find((v) => v.id === selectedId) ?? null;
  const latestNumber = versions[0]?.version_number ?? 0;

  const handleRestore = async () => {
    if (!selected) return;
    setRestoring(true);
    try {
      await onRestore(selected);
      onClose();
    } finally {
      setRestoring(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-stone-900/50 backdrop-blur-sm" onClick={onClose} />
      <div
        ref={dialogRef}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col overflow-hidden animate-fade-up"
        role="dialog"
        aria-modal="true"
        aria-label="Version history"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <HistoryIcon className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-semibold text-stone-900">Version history</h2>
              <p className="text-xs text-stone-500">
                {versions.length} {versions.length === 1 ? 'version' : 'versions'} saved
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 flex min-h-0">
          <div className="w-72 shrink-0 border-r border-stone-200 overflow-y-auto thin-scrollbar bg-stone-50">
            {loading ? (
              <div className="p-4 space-y-3">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="h-14 rounded-lg bg-stone-200/70 animate-pulse" />
                ))}
              </div>
            ) : versions.length === 0 ? (
              <div className="p-6 text-sm text-stone-500 text-center">
                No versions yet. Save the page to create the first one.
              </div>
            ) : (
              <ul className="p-3 space-y-1.5">
                {versions.map((v, idx) => {
                  const active = v.id === selectedId;
                  return (
                    <li key={v.id}>
                      <button
                        onClick={() => setSelectedId(v.id)}
                        className={`w-full text-left rounded-lg px-3 py-2.5 transition-colors ${
                          active ? 'bg-emerald-600 text-white shadow-sm' : 'hover:bg-stone-100 text-stone-700'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                              active ? 'bg-white/20 text-white' : 'bg-stone-200 text-stone-600'
                            }`}
                          >
                            v{v.version_number}
                          </span>
                          {idx === 0 && (
                            <span
                              className={`text-[10px] font-medium uppercase tracking-wide ${
                                active ? 'text-emerald-100' : 'text-emerald-600'
                              }`}
                            >
                              Latest
                            </span>
                          )}
                        </div>
                        <div className={`text-sm mt-1 truncate ${active ? 'text-white' : 'text-stone-900'}`}>
                          {v.title}
                        </div>
                        <div className={`text-xs mt-0.5 ${active ? 'text-emerald-100' : 'text-stone-500'}`}>
                          {new Date(v.created_at).toLocaleString()}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="flex-1 flex flex-col min-w-0">
            {selected ? (
              <>
                <div className="flex items-center justify-between px-5 py-3 border-b border-stone-200">
                  <div className="flex items-center gap-2 text-sm text-stone-500">
                    <Eye className="w-4 h-4" />
                    Preview of version {selected.version_number}
                  </div>
                  <button
                    onClick={handleRestore}
                    disabled={restoring}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                  >
                    <RotateCcw className={`w-4 h-4 ${restoring ? 'animate-spin' : ''}`} />
                    {restoring ? 'Restoring…' : `Restore v${selected.version_number}`}
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto thin-scrollbar px-6 py-4">
                  <div className="md-preview max-w-3xl">
                    <div dangerouslySetInnerHTML={{ __html: renderMarkdown(selected.content) }} />
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-stone-400 gap-2">
                <FileText className="w-10 h-10" />
                <p className="text-sm">Select a version to preview it</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
