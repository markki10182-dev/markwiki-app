/*
# Create wiki pages and version history tables

1. New Tables
- `pages`: one row per wiki page.
  - `id` (uuid, primary key, auto-generated)
  - `title` (text, not null) — page title shown in the sidebar
  - `icon` (text, default '📄') — emoji shown next to the page
  - `content` (text, not null, default '') — current Markdown source
  - `created_at` (timestamptz, default now())
  - `updated_at` (timestamptz, default now())
- `page_versions`: immutable snapshot created each time a page is saved.
  - `id` (uuid, primary key, auto-generated)
  - `page_id` (uuid, not null, references pages.id ON DELETE CASCADE)
  - `version_number` (integer, not null)
  - `title` (text, not null) — title at time of snapshot
  - `content` (text, not null) — Markdown source at time of snapshot
  - `created_at` (timestamptz, default now())
  - Index on `page_id` for fast history lookups.

2. Security
- Enable RLS on both tables.
- This is a single-tenant app with no sign-in, so policies target
  `anon, authenticated` and intentionally allow full CRUD (`USING (true)` /
  `WITH CHECK (true)`), documented here as intentional public data.
- Grant SELECT/INSERT/UPDATE/DELETE on both tables to `anon, authenticated`.

3. Seed Data
- One welcome page ("Welcome to MarkWiki") so the workspace is never empty,
  referenced by its stable title (no hardcoded ids).

4. Notes
- Snapshots are written by the app on each save; the newest version mirrors
  the current page content.
*/

CREATE TABLE IF NOT EXISTS pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  icon text NOT NULL DEFAULT '📄',
  content text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS page_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id uuid NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
  version_number integer NOT NULL,
  title text NOT NULL,
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS page_versions_page_id_idx ON page_versions (page_id);

ALTER TABLE pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_versions ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON pages TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON page_versions TO anon, authenticated;

DROP POLICY IF EXISTS "Public read pages" ON pages;
CREATE POLICY "Public read pages" ON pages
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public insert pages" ON pages;
CREATE POLICY "Public insert pages" ON pages
  FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Public update pages" ON pages;
CREATE POLICY "Public update pages" ON pages
  FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public delete pages" ON pages;
CREATE POLICY "Public delete pages" ON pages
  FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public read page_versions" ON page_versions;
CREATE POLICY "Public read page_versions" ON page_versions
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public insert page_versions" ON page_versions;
CREATE POLICY "Public insert page_versions" ON page_versions
  FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Public delete page_versions" ON page_versions;
CREATE POLICY "Public delete page_versions" ON page_versions
  FOR DELETE TO anon, authenticated USING (true);

INSERT INTO pages (title, icon, content)
SELECT 'Welcome to MarkWiki', '👋',
'# Welcome to MarkWiki

This is your **Markdown + Wiki + Version Control** workspace.

## What you can do

- **Organize** pages in the sidebar on the left
- **Write** Markdown on the left pane and watch the **live preview** on the right
- **Track** every save as a version — open **History** to browse and restore any previous edit

## Markdown cheat sheet

| Syntax | Result |
| --- | --- |
| `# Heading` | Heading |
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `` `code` `` | inline code |
| `- item` | bullet list |

```js
// Code blocks work too
const hello = "world";
```

> Blockquotes, [links](https://example.com), images, tables and task lists are all supported.

Start editing this page, or create a new one from the sidebar.'
WHERE NOT EXISTS (SELECT 1 FROM pages WHERE title = 'Welcome to MarkWiki');
