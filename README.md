# CareerOS — From Career Confusion to Career Clarity

CareerOS is an AI-powered, discipline-inclusive career operating system built for all college students (Engineering, Management, Commerce, Arts & Humanities, Science, and Interdisciplinary tracks). Instead of disconnected job boards or generic chatbots, CareerOS shares student state across **8 integrated modules** so every action updates your Career DNA, Skill Gap Radar, Roadmap, Portfolio, and AI Career Agent.

## Key Features

- **Welcome, Auth & Student Onboarding Wizard**: Supports Supabase Auth (Email + Google OAuth) as well as zero-config **Instant Demo Mode** with persistent browser storage.
- **Signature Features**:
  - **Career DNA (0–100)**: Transparent, explainable readiness score computed across Skill Coverage (30%), Learning Momentum (20%), Applied Project Proof (20%), Roadmap Execution (15%), and Professional Identity (15%).
  - **What Should I Do Today?**: Top 3 daily priorities dynamically derived from your roadmap, skill gaps, active projects, and LinkedIn readiness.
  - **Career Gap Radar**: Interactive Recharts radar chart comparing current skills against target role expectations.
  - **Contextual AI Career Agent**: Understands your entire CareerOS workspace and proposes one-click workspace updates (requires explicit student approval).
- **8 Connected Modules**:
  1. **Discover** — Discipline-inclusive career recommendations + up to 3-way Career Comparison.
  2. **My Roadmap** — Weekly milestones synced with learning progress and goal switches.
  3. **Learn & Upskill** — Skill inventory + curated documentation/courses that sync proficiency and roadmap tasks.
  4. **Build & Showcase** — Goal-aligned projects with checkable milestones, GitHub profile link, and automatic Professional Identity syncing.
  5. **Opportunities** — Hackathons, competitions, workshops, scholarships, and conferences with relevance scoring and clear demonstration labels.
  6. **Professional Identity** — Resume builder, printable resume preview, AI bio/pitch optimizer, LinkedIn checklist, and synced portfolio projects.
  7. **Internships & Jobs** — Skill-matched roles, self-managed application tracker, and interview prep drills.
  8. **AI Career Agent** — Persistent floating drawer + full-screen contextual coaching workspace.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide React, Recharts, React Router
- **Backend / Database**: Supabase Auth + PostgreSQL schema (`supabase/migrations/001_initial_schema.sql`) with Row Level Security
- **AI**: Official Google GenAI SDK (`@google/genai`) via server-side endpoint (`api/ai.ts` for Vercel & Vite dev middleware for local development)

## Quick Start (Zero-Config Demo Mode)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the local URL shown in your terminal and click **Explore Live Demo Workspace** (or **Build My Career DNA** to run the onboarding wizard).

## Configuring Live Supabase & Google Gemini (Optional)

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Set frontend Supabase credentials in `.env`:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Set server-side Gemini credential in `.env` (**never** prefix with `VITE_`):
   - `GEMINI_API_KEY`
   - `GEMINI_MODEL=gemini-2.5-flash`
4. Apply `supabase/migrations/001_initial_schema.sql` in your Supabase SQL Editor to create all 16 tables, indexes, and Row Level Security policies.

## Production Build & Vercel Deployment

1. Verify TypeScript & Vite production build:
   ```bash
   npm run build
   ```
2. Deploy to Vercel (`vercel.json` is pre-configured for SPA routing and `/api/ai` serverless execution):
   - Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `GEMINI_API_KEY`, and `GEMINI_MODEL` in Vercel Project Environment Variables.
   - Run `vercel --prod` or connect the Git repository in Vercel.
