# Project memory

## Product intent & audience

- Pivoted from generic Markdown wiki to **AI Knowledge & Prompt Wiki** (MarkWiki branding retained): teams store prompts and AI knowledge with built-in version control; no accounts/signup — single shared public workspace.
- Positioning based on 2026 trend stats: AI Assistants/Agents fastest-growing category; prompt library market growing ~27.8%/yr; 89% of devs use AI weekly.
- Core flows: landing page → workspace (sidebar page list + split Markdown editor with live preview) → version history modal (view/restore).
- Every save creates a numbered snapshot; restores are saved as new versions (nothing destructively lost). Delete requires confirmation; Ctrl/Cmd+S saves; unread-changes indicator in sidebar; editor modes: write / split / preview.
- Landing copy: headline "Your team's AI knowledge, versioned like code", CTAs "Build your prompt library" / "Open your prompt wiki", badge "Prompts + Knowledge Base + Version Control"; hero mockup shows a real prompt page (system prompt, model, temperature, `{{ticket_text}}` variable). Tab title: "MarkWiki — Your Team's AI Knowledge & Prompt Wiki".
- Deployment target: `markwiki-ai.vercel.app` (user confirmed name is available; 404 DEPLOYMENT_NOT_FOUND means unclaimed). Path: export Bolt project to GitHub (account `markki10182-dev`) → import into Vercel → deploy. Alternative one-click option mentioned: Bolt Publish to `.bolt.host`.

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
- AI/prompt-wiki direction chosen for the user based on cited market-growth statistics (per user request to pick 1 of 4 options).
- **Vercel deployment requires env vars** `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (from Supabase → Project Settings → API); without them, landing renders but workspace can't load pages. `.env.example` added to document this; values go in Vercel project settings, not the file.
- Live-demo links to be updated in GitHub profile and README (replacing Bolt links) after deploy.

## Open questions & assumptions

- No auth/multi-user model; single shared workspace assumed.
- Restore-as-new-version semantics to avoid data loss — hard rollback may be wanted later.
- Concurrency/real-time collaboration not addressed.
- Whether user accepts the AI prompt-wiki pivot is unconfirmed (they asked for a stats-based pick but haven't responded yet).
- User hasn't confirmed completing the GitHub export / Vercel deploy yet; live URL availability at `markwiki-ai.vercel.app` unverified.