import { useMemo, useEffect, useRef, useState } from 'react';
import { Eye, Code2, Columns2, History } from 'lucide-react';
import { renderMarkdown } from '@/lib/markdown';
import type { WikiPage } from '@/lib/supabase';

type ViewMode = 'split' | 'write' | 'preview';

interface Props {
  page: WikiPage;
  content: string;
  dirty: boolean;
  saving: boolean;
  onChange: (value: string) => void;
  onSave: () => void;
  onOpenHistory: () => void;
}

export default function Editor({
  page,
  content,
  dirty,
  saving,
  onChange,
  onSave,
  onOpenHistory,
}: Props) {
  const [viewMode, setViewMode] = useState<'split' | 'write' | 'preview'>('split');
  const previewRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const html = useMemo(() => renderMarkdown(content), [content]);

  // Auto-scroll preview to follow the caret while typing in split mode
  const syncScroll = () => {
    if (viewMode !== 'split' || !previewRef.current || !textareaRef.current) return;
    const ta = textareaRef.current;
    const ratio = ta.scrollTop / Math.max(1, ta.scrollHeight - ta.clientHeight);
    previewRef.current.scrollTop = ratio * Math.max(0, previewRef.current.scrollHeight - previewRef.current.clientHeight);
  };

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.addEventListener('scroll', syncScroll);
    return () => ta.removeEventListener('scroll', syncScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewMode]);

  // Ctrl/Cmd+S to save
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (!saving) onSave();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSave, saving]);

  const tabButton = (mode: ViewMode, icon: React.ReactNode, label: string) => (
    <button
      onClick={() => setViewMode(mode)}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
        viewMode === mode ? 'bg-stone-900 text-white' : 'text-stone-500 hover:text-stone-800 hover:bg-stone-100'
      }`}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-white">
      {/* Toolbar */}
      <div className="h-14 shrink-0 border-b border-stone-200 flex items-center justify-between gap-3 px-4">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-lg shrink-0">{page.icon}</span>
          <div className="min-w-0">
            <h1 className="font-semibold text-stone-900 truncate leading-tight">{page.title}</h1>
            <p className="text-[11px] text-stone-400">
              {dirty ? 'Unsaved changes' : 'All changes saved'} · Last updated{' '}
              {new Date(page.updated_at).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-0.5 bg-stone-100 rounded-lg p-0.5">
            {tabButton('write', <Code2 className="w-3.5 h-3.5" />, 'Write')}
            {tabButton('split', <Columns2 className="w-3.5 h-3.5" />, 'Split')}
            {tabButton('preview', <Eye className="w-3.5 h-3.5" />, 'Preview')}
          </div>
          <button
            onClick={onOpenHistory}
            className="p-2 rounded-lg text-stone-500 hover:text-stone-800 hover:bg-stone-100 transition-colors"
            aria-label="Version history"
            title="Version history"
          >
            <History className="w-4 h-4" />
          </button>
          <button
            onClick={onSave}
            disabled={saving || !dirty}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {saving ? 'Saving…' : dirty ? 'Save' : 'Saved'}
          </button>
        </div>
      </div>

      {/* Panes */}
      <div className="flex-1 flex min-h-0">
        {viewMode !== 'preview' && (
          <div className={`flex flex-col min-w-0 ${viewMode === 'split' ? 'w-1/2 border-r border-stone-200' : 'flex-1'}`}>
            <div className="px-4 py-1.5 text-[11px] uppercase tracking-wider text-stone-400 font-medium border-b border-stone-100 shrink-0">
              Markdown
            </div>
            <textarea
              ref={textareaRef}
              value={content}
              onChange={(e) => onChange(e.target.value)}
              spellCheck={false}
              className="flex-1 w-full resize-none p-4 font-mono text-sm leading-relaxed text-stone-800 bg-stone-50/50 focus:outline-none thin-scrollbar"
              placeholder="# Start writing…"
            />
          </div>
        )}

        {viewMode !== 'write' && (
          <div className={`flex flex-col min-w-0 ${viewMode === 'split' ? 'w-1/2' : 'flex-1'}`}>
            <div className="px-4 py-1.5 text-[11px] uppercase tracking-wider text-stone-400 font-medium border-b border-stone-100 shrink-0">
              Preview
            </div>
            <div ref={previewRef} className="flex-1 overflow-y-auto thin-scrollbar px-8 py-5">
              <div className="md-preview max-w-3xl mx-auto">
                <div dangerouslySetInnerHTML={{ __html: html }} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
