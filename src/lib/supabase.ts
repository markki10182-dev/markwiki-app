import { createClient } from '@supabase/supabase-js';

const env = import.meta.env;

export const supabase = createClient(
  env.VITE_SUPABASE_URL ?? env.SUPABASE_URL,
  env.VITE_SUPABASE_ANON_KEY ?? env.SUPABASE_ANON_KEY,
);

export interface WikiPage {
  id: string;
  title: string;
  icon: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface PageVersion {
  id: string;
  page_id: string;
  version_number: number;
  title: string;
  content: string;
  created_at: string;
}
