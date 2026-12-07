# Project memory

## Product intent & audience

- Pivoted from generic Markdown wiki to **AI Knowledge & Prompt Wiki** (MarkWiki branding retained): teams store prompts and AI knowledge with built-in version control; no accounts/signup — single shared public workspace.
- Positioning based on 2026 trend stats: AI Assistants/Agents fastest-growing category; prompt library market growing ~27.8%/yr; 89% of devs use AI weekly.
- Core flows unchanged: landing page → workspace (sidebar page list + split Markdown editor with live preview) → version history modal (view/restore).
- Every save creates a numbered snapshot; restores are saved as new versions (nothing destructively lost). Delete requires confirmation; Ctrl/Cmd+S saves; unread-changes indicator in sidebar; editor modes: write / split / preview.
- Landing copy now prompt-library themed: headline "Your team's AI knowledge, versioned like code", CTAs "Build your prompt library" / "Open your prompt wiki", closing line "Stop losing your best prompts in chat history"; badge "Prompts + Knowledge Base + Version Control".
- Hero mockup shows a real prompt page (system prompt, model, temperature, `{{ticket_text}}` variable). Feature cards framed as: organize prompt library, live preview, version rollback when model updates break prompts.
- Welcome page rewritten as prompt-storage guide with copyable prompt page template. Browser tab title: "MarkWiki — Your Team's AI Knowledge & Prompt Wiki".

## Brand personality & voice

- Modern, polished, developer-friendly tooling aesthetic; not cookie-cutter.
- Friendly, concise copy; trend-informed positioning; prompt/AI-workflow vocabulary throughout.

## Visual design & UX direction

- Landing: hero with live editor mockup showing prompt page (model/temp/variables), three feature cards, CTA opening workspace.
- Workspace: dark collapsible sidebar with page list, create/delete; light editor area with split editor + preview.
- Keyboard shortcut (Cmd/Ctrl+S) + toolbar actions; history modal with rendered preview and one-click restore.

## Decisions, constraints & rationale

- Framework: Vite + React (JSX, Tailwind, lucide-react icons); `@/` path alias for modules.
- Persistence via Supabase: `pages` + `page_versions` tables; welcome page seeded (content updated for prompt-wiki context).
- RLS intentionally permissive (public single-tenant, no auth); advisor warnings expected and documented in migration.
- Custom in-house Markdown renderer rather than external markdown package.
- Build/type checks pass; icon-picker stub and unused imports cleaned up.
- Choice of AI/prompt-wiki direction was made for the user, justified by cited market-growth statistics (per user request to pick 1 of 4 options based on popularity stats).

## Open questions & assumptions

- No auth/multi-user model; single shared workspace assumed.
- Restore-as-new-version semantics to avoid data loss — hard rollback may be wanted later.
- Concurrency/real-time collaboration not addressed.
- Whether user accepts the AI prompt-wiki pivot is unconfirmed (they asked for a stats-based pick but haven't responded yet).