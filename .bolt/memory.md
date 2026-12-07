# Project memory

## Product intent & audience

- MarkWiki: single-tenant Markdown wiki with built-in version control; no accounts/signup — a shared public workspace.
- Core flows: landing page → workspace (sidebar page list + split-screen Markdown editor with live preview) → version history modal (view/restore snapshots).
- Every save creates a numbered snapshot; restores are saved as new versions (nothing destructively lost).
- Delete requires confirmation; Ctrl/Cmd+S saves; unread-changes indicator in sidebar; editor can be write-only / split / preview-only.
- Seeded with a "Welcome to MarkWiki" page doubling as a Markdown cheat sheet.

## Brand personality & voice

- Modern, polished, developer-friendly tooling aesthetic; not cookie-cutter.
- Friendly, concise product copy; "start editing — no signup needed" tone.

## Visual design & UX direction

- Landing: hero with live editor mockup, feature cards, CTA opening the workspace.
- Workspace: dark sidebar (collapsible) with page list, create/delete; light editor area with split editor + preview.
- Keyboard shortcuts (Cmd/Ctrl+S) and toolbar actions; modal for history with rendered preview and one-click restore.

## Decisions, constraints & rationale

- Framework: Vite + React (JSX, Tailwind, lucide-react icons); `@/` path alias for modules.
- Persistence via Supabase: `pages` table + `page_versions` table; database seeded with welcome page.
- RLS is intentionally permissive (public single-tenant, no auth); security advisor warnings are expected and documented in the migration.
- Custom in-house Markdown renderer rather than adding an external markdown package.
- Build and type checks pass; icon-picker stub and unused imports were cleaned up.

## Open questions & assumptions

- No auth/multi-user model yet; single shared workspace is the current assumption.
- Restore-as-new-version semantics chosen to avoid data loss — user may want hard rollback later.
- Concurrency/real-time collaboration not addressed; may be needed if multiple editors use it.