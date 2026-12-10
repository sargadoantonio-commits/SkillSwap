# SkillSwap — A student skill exchange platform
IT 415 Final Project · DNSC Institute of Computing · BSIT 4E
Team: Frank Jay Rato, Antonio Sargado Jr., Ronian Dave P. Tolentino

**Live:** `<paste Vercel URL>` · **Repo:** https://github.com/sargadoantonio-commits/SkillSwap

## Problem
Students have skills to share but no structured, free way to trade them with peers; paid courses are costly and tutorials are impersonal.

## Intended users
Students (primary), student organizations, and self-directed freelance learners. Registration with a valid email is required to post skills or request swaps.

## Core features
Email sign-up/login/logout (Supabase Auth) · skill profile · public skill board · search + filters (category, level, availability) · swap requests (propose, accept, decline, mark completed) · dashboard with full CRUD on own skills · responsive UI.

## Tech stack
Next.js 14 (App Router) · Tailwind CSS · Supabase (PostgreSQL, Auth, Row Level Security, Storage) · Vercel · GitHub.

## Data model
- `profiles` (id → auth.users, display_name, bio, avatar_url)
- `skills` (user_id → profiles, kind teach/learn, title, category, level, availability, description)
- `swap_requests` (requester_id, receiver_id → profiles; requested_skill_id, offered_skill_id → skills; message; status pending/accepted/declined/completed)

Relationships: profiles 1—N skills; profiles 1—N swap_requests (as requester and as receiver); skills 1—N swap_requests.
**RLS:** everyone reads profiles/skills; users write only their own rows; swap requests are visible/updatable only to the two parties; only the requester can create or delete (while pending).

## Run locally
1. `npm install`
2. Create a Supabase project, run `supabase/schema.sql` in the SQL editor.
3. Copy `.env.example` to `.env.local` and fill:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. `npm run dev` → http://localhost:3000

## Deploy
Push to GitHub → import repo in Vercel → add the two env vars → deploy. In Supabase, set Auth → URL Configuration → Site URL to the Vercel URL.
