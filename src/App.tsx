import { useCallback, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Landing from '@/components/Landing';
import Sidebar from '@/components/Sidebar';
import Editor from '@/components/Editor';
import VersionHistoryModal from '@/components/VersionHistoryModal';
import { supabase, type WikiPage, type PageVersion } from '@/lib/supabase';

type Screen = 'landing' | 'workspace';

function App() {
  const [screen, setScreen] = useState<Screen>('landing');
  const [pages, setPages] = useState<WikiPage[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [historyOpen, setHistoryOpen] = useState(false);
  const [versions, setVersions] = useState<PageVersion[]>([]);
  const [versionsLoading, setVersionsLoading] = useState(false);

  const activePage = pages.find((p) => p.id === activeId) ?? null;

  const loadPages = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error: err } = await supabase
      .from('pages')
      .select('*')
      .order('created_at', { ascending: true });
    if (err) {
      setError('Could not load your pages. Please try again.');
    } else {
      setPages(data ?? []);
      setActiveId((current) => current ?? data?.[0]?.id ?? null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (screen === 'workspace') void loadPages();
  }, [screen, loadPages]);

  const activePageForDraft = pages.find((p) => p.id === activeId) ?? null;
  const contentKey = activePageForDraft?.content ?? '';
  useEffect(() => {
    setDraft(contentKey);
    setDirty(false);
  }, [activeId, contentKey]);

  const selectPage = (id: string) => {
    setActiveId(id);
  };

  const savePage = useCallback(async () => {
    if (!activePage || !dirty || saving) return;
    setSaving(true);
    setError(null);

    // Determine the next version number from existing history
    const { data: latest, error: vErr } = await supabase
      .from('page_versions')
      .select('version_number')
      .eq('page_id', activePage.id)
      .order('version_number', { ascending: false })
      .limit(1);

    if (vErr) {
      setError('Could not check version history. Save aborted.');
      setSaving(false);
      return;
    }

    const versionNumber = (latest?.[0]?.version_number ?? 0) + 1;

    const { error: updErr } = await supabase
      .from('pages')
      .update({ content: draft, updated_at: new Date().toISOString() })
      .eq('id', activePage.id);

    if (updErr) {
      setError('Could not save your changes. Please try again.');
      setSaving(false);
      return;
    }

    const { error: snapErr } = await supabase.from('page_versions').insert({
      page_id: activePage.id,
      version_number: versionNumber,
      title: activePage.title,
      content: draft,
    });

    if (snapErr) {
      setError('Saved the page, but could not create a version snapshot.');
    }

    setPages((prev) =>
      prev.map((p) =>
        p.id === activePage.id ? { ...p, content: draft, updated_at: new Date().toISOString() } : p,
      ),
    );
    setDirty(false);
    setSaving(false);
  }, [activePage, draft, dirty, saving]);

  const createPage = async (title: string) => {
    setError(null);
    const { data, error: err } = await supabase
      .from('pages')
      .insert({ title, content: `# ${title}\n\nStart writing…` })
      .select()
      .single();

    if (err || !data) {
      setError('Could not create the page. Please try again.');
      return;
    }
    setPages((prev) => [...prev, data]);
    setActiveId(data.id);
  };

  const deletePage = async (id: string) => {
    setError(null);
    const { error: err } = await supabase.from('pages').delete().eq('id', id);
    if (err) {
      setError('Could not delete the page. Please try again.');
      return;
    }
    setPages((prev) => {
      const next = prev.filter((p) => p.id !== id);
      if (id === activeId) setActiveId(next[0]?.id ?? null);
      return next;
    });
  };

  const openHistory = async () => {
    if (!activePage) return;
    setHistoryOpen(true);
    setVersionsLoading(true);
    const { data, error: err } = await supabase
      .from('page_versions')
      .select('*')
      .eq('page_id', activePage.id)
      .order('version_number', { ascending: false });
    if (err) {
      setError('Could not load version history.');
    } else {
      setVersions(data ?? []);
    }
    setVersionsLoading(false);
  };

  const restoreVersion = async (version: PageVersion) => {
    if (!activePage) return;
    setError(null);

    const { data: latest } = await supabase
      .from('page_versions')
      .select('version_number')
      .eq('page_id', activePage.id)
      .order('version_number', { ascending: false })
      .limit(1);

    const nextNumber = (latest?.[0]?.version_number ?? 0) + 1;

    const { error: updErr } = await supabase
      .from('pages')
      .update({ content: version.content, updated_at: new Date().toISOString() })
      .eq('id', activePage.id);
    if (updErr) {
      setError('Could not restore the version. Please try again.');
      return;
    }

    await supabase.from('page_versions').insert({
      page_id: activePage.id,
      version_number: nextNumber,
      title: version.title,
      content: version.content,
    });

    setPages((prev) =>
      prev.map((p) =>
        p.id === activePage.id
          ? { ...p, content: version.content, updated_at: new Date().toISOString() }
          : p,
      ),
    );
    setDraft(version.content);
    setDirty(false);
  };

  if (screen === 'landing') {
    return (
      <>
        <Landing onEnter={() => setScreen('workspace')} />
        <Analytics />
      </>
    );
  }

  return (
    <>
      <div className="h-screen flex overflow-hidden">
        <Sidebar
          pages={pages}
          activeId={activeId}
          saving={saving}
          dirty={dirty}
          onSelect={selectPage}
          onCreate={createPage}
          onDelete={deletePage}
          onOpenHistory={openHistory}
          onSave={savePage}
        />

        <main className="flex-1 flex flex-col min-w-0">
          {error && (
            <div className="px-4 py-2.5 bg-red-50 border-b border-red-200 text-red-700 text-sm flex items-center justify-between shrink-0">
              <span>{error}</span>
              <button onClick={() => setError(null)} className="text-red-500 hover:text-red-700 font-medium">
                Dismiss
              </button>
            </div>
          )}

          {loading ? (
            <div className="flex-1 flex items-center justify-center text-stone-400 text-sm">
              Loading your wiki…
            </div>
          ) : activePage ? (
            <Editor
              page={activePage}
              content={draft}
              dirty={dirty}
              saving={saving}
              onChange={(value) => {
                setDraft(value);
                setDirty(true);
              }}
              onSave={savePage}
              onOpenHistory={openHistory}
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center gap-3 text-stone-400">
              <p className="text-sm">No page selected. Create one from the sidebar.</p>
            </div>
          )}
        </main>

        <VersionHistoryModal
          open={historyOpen}
          versions={versions}
          loading={versionsLoading}
          onClose={() => setHistoryOpen(false)}
          onRestore={restoreVersion}
        />
      </div>
      <Analytics />
    </>
  );
}

export default App;
