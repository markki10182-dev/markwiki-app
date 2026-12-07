import { useState } from 'react';
import {
  FileText,
  Plus,
  Trash2,
  History,
  Save,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import type { WikiPage } from '@/lib/supabase';

interface Props {
  pages: WikiPage[];
  activeId: string | null;
  saving: boolean;
  dirty: boolean;
  onSelect: (id: string) => void;
  onCreate: (title: string) => void;
  onDelete: (id: string) => void;
  onOpenHistory: () => void;
  onSave: () => void;
}

export default function Sidebar({
  pages,
  activeId,
  saving,
  dirty,
  onSelect,
  onCreate,
  onDelete,
  onOpenHistory,
  onSave,
}: Props) {
  const [open, setOpen] = useState(true);
  const [creating, setCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const submitNew = () => {
    const title = newTitle.trim();
    if (!title) return;
    onCreate(title);
    setNewTitle('');
    setCreating(false);
  };

  return (
    <aside
      className={`bg-stone-900 text-stone-200 flex flex-col transition-all duration-300 shrink-0 ${
        open ? 'w-64' : 'w-14'
      }`}
    >
      <div className="flex items-center justify-between px-3 h-14 shrink-0">
        {open && (
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-sm truncate">MarkWiki</span>
          </div>
        )}
        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          aria-label={open ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {open ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
        </button>
      </div>

      {open && (
        <>
          <div className="px-3 pb-2 flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">Pages</span>
            <span className="text-[11px] text-stone-500">{pages.length}</span>
          </div>

          <nav className="flex-1 overflow-y-auto thin-scrollbar px-2 space-y-0.5 pb-2">
            {pages.map((page) => {
              const active = page.id === activeId;
              const deleting = page.id === deleteId;
              return (
                <div key={page.id} className="group relative">
                  <button
                    onClick={() => onSelect(page.id)}
                    className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-sm transition-colors ${
                      active ? 'bg-stone-700/80 text-white' : 'text-stone-300 hover:bg-stone-800'
                    }`}
                  >
                    <span className="shrink-0">{page.icon}</span>
                    <span className="truncate text-left flex-1">{page.title}</span>
                    {active && dirty && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />}
                  </button>
                  <button
                    onClick={() => setDeleteId(deleting ? null : page.id)}
                    className={`absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-stone-500 hover:text-red-400 hover:bg-stone-700 transition-all ${
                      deleting ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                    aria-label={`Delete ${page.title}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  {deleting && (
                    <div className="mx-1 mt-1 mb-2 rounded-lg bg-stone-800 border border-stone-700 p-2.5 space-y-2">
                      <p className="text-xs text-stone-400">Delete "{page.title}" and its history?</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            onDelete(page.id);
                            setDeleteId(null);
                          }}
                          className="flex-1 px-2 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-medium transition-colors"
                        >
                          Delete
                        </button>
                        <button
                          onClick={() => setDeleteId(null)}
                          className="flex-1 px-2 py-1 rounded-md bg-stone-700 hover:bg-stone-600 text-stone-200 text-xs font-medium transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {creating ? (
              <div className="rounded-lg bg-stone-800 p-2 space-y-2">
                <input
                  autoFocus
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') submitNew();
                    if (e.key === 'Escape') {
                      setCreating(false);
                      setNewTitle('');
                    }
                  }}
                  placeholder="Page name…"
                  className="w-full bg-stone-900 border border-stone-600 rounded-md px-2 py-1.5 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-emerald-500"
                />
                <div className="flex gap-2">
                  <button
                    onClick={submitNew}
                    className="flex-1 px-2 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-colors"
                  >
                    Create
                  </button>
                  <button
                    onClick={() => {
                      setCreating(false);
                      setNewTitle('');
                    }}
                    className="px-2 py-1 rounded-md text-stone-400 hover:text-white text-xs transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setCreating(true)}
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-sm text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
              >
                <Plus className="w-4 h-4" />
                New page
              </button>
            )}
          </nav>

          <div className="p-3 border-t border-stone-800 space-y-1.5 shrink-0">
            <button
              onClick={onSave}
              disabled={saving || !dirty}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors"
            >
              <Save className={`w-4 h-4 ${saving ? 'animate-pulse' : ''}`} />
              {saving ? 'Saving…' : dirty ? 'Save changes' : 'Saved'}
            </button>
            <button
              onClick={onOpenHistory}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-sm font-medium transition-colors"
            >
              <History className="w-4 h-4" />
              History
            </button>
          </div>
        </>
      )}
    </aside>
  );
}
