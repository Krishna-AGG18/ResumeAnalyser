# 📜 Changelog & Version History

All notable changes, commits, architectural updates, and feature implementations for the **Intelligent Resume Analysis & Semantic Job Matching System** are documented in this file in chronological order.

Format based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## 🚀 [Phase 4: NVIDIA Nemotron LLM Integration via OpenRouter] — 2026-10-30

### 🧠 Autonomous Recruiter Intelligence & Resume Optimization (`backend/` & `frontend/`)
- **`backend/src/services/aiService.ts`**:
  - Implemented OpenRouter client targeting `nvidia/nemotron-3.5-lightning`.
  - Added `optimizeBulletPoint`: rewrites passive bullet points into 3 quantified Google XYZ variations (`Accomplished [X] as measured by [Y], by doing [Z]`) across Performance, Scale, and Delivery dimensions with actionable critique.
  - Added `generateExecutiveCritique`: delivers autonomous hiring verdicts, candidate strengths, critical profile vulnerabilities, and 3 targeted technical interview questions with recruiter rationale and benchmark answers.
- **`backend/src/controllers/aiController.ts`**:
  - Registered `POST /api/ai/optimize-bullet` and `POST /api/ai/critique` handlers with input validation and error handling.
- **`backend/src/app.ts`**:
  - Mounted `/api/ai/optimize-bullet` and `/api/ai/critique` endpoints; exposed active AI model in `/api/health`.
- **`frontend/services/api.ts`**:
  - Added `BulletOptimizationResponse` and `ExecutiveCritiqueResponse` interfaces and `ApiService.optimizeBulletPoint()` and `ApiService.generateExecutiveCritique()` methods.
- **`frontend/components/dashboard/dashboard.tsx`**:
  - **Tab 3 (Resume Optimizer)**: Transformed into an interactive AI sandbox powered by NVIDIA Nemotron 3.5. Includes preset quick chips, live gap keyword injection, real-time Google XYZ transformation, copy-to-clipboard, and 1-click **"Apply to Draft"** injection into the live resume editor.
  - **Tab 1 (Live Analyzer)**: Added a dedicated **"NVIDIA Nemotron Executive Verdict & Interview Prep"** evaluation suite rendering hiring verdicts, top strengths, gap vulnerabilities, and 3 technical interview prep cards.
  - **Tab 4 (System & Models)**: Added **NVIDIA Nemotron LLM Engine** topology node (`nvidia/nemotron-3.5-lightning`, 262k context window, active OpenRouter gateway).

---

## 📊 Dedicated Frontend Dashboard & Backend Integration (`frontend/` & `backend/`) — 2026-10-13
- **`frontend/components/dashboard/dashboard.tsx`**:
  - **Decoupled Sample Benchmark Roles & Clean Startup**: Benchmark jobs are now client-side presets accessed via `Sample Roles ▾` dropdown without polluting Neon DB. The Target Job Description workbench starts 100% clean with an empty editor and zero pre-populated cards.
  - **Custom JD Save & Instant Delete Lifecycle**: Users can enter custom JD requirements, click `+ Save JD` to persist to Neon DB with custom title and focus subtitle, view them under `Saved in DB (X)`, and delete them instantly via the `Trash2` icon or `Delete from DB` button.
  - **Independent Clear Text Actions**: Added dedicated `Clear Text` triggers to both Candidate Resume and Target Job footers for quick reset of individual inputs.
  - **Fixed Non-Scrolling Left Sidebar**: Locked dashboard app-shell to viewport height (`h-screen overflow-hidden`) with independently scrolling main content area (`overflow-y-auto dark-scrollbar`); the sidebar (`aside`) remains permanently pinned and fixed on the left at all times.
  - **Full-Width Screen Alignment**: Removed restricted `max-w-7xl` container, making the dashboard span 100% of the screen width with the sidebar flush to the left edge, eliminating awkward rightward shift.
  - **Clean Default Empty State**: Initialized textareas cleanly with helpful placeholder guides; added dual `Load Sample` and `Clear` action buttons.
  - **Dynamic Analysis Summary Widget**: Upgraded sidebar card from a static formula box into a live dynamic widget that automatically updates with the candidate's real overall score, tier, and 5-signal component breakdown upon analysis or audit inspection.
  - **Generic Resume Template**: Replaced hardcoded personal details in [`services/api.ts`](file:///d:/github/ResumeAnalyser/frontend/services/api.ts) with a generic, professional candidate resume structure (`Alex Morgan`) for testing ATS parsing.
  - **Live Match & Scoring Engine**: Upload PDF/DOCX resumes, load Krishna's verified sample resume, select from job presets, run real-time SBERT vector matching, and view 5 component signal breakdowns ($35\%$ Skill, $25\%$ Semantic, $15\%$ Experience, $15\%$ Keywords, $10\%$ Education) with high-contrast metric cards and icons (`Code2`, `Sparkles`, `Briefcase`, `Search`, `GraduationCap`).
  - **Visual & Contrast Overhaul**: High-contrast typography (`text-zinc-100`, `font-mono` textareas), glowing Neon DB status indicators, active white navigation pills, and crisp 72px score displays.
  - **Target Job Description Management**: Clear `Trash2` delete button directly on every job card with red hover indicator, "Delete Selected JD" footer trigger, "Restore Defaults" option, and "Save JD to Neon Database" modal dialog.
  - **Neon DB Audit Logs**: Displays up to 50 historical audits persisted in cloud PostgreSQL (`analyses` table), showing ID, score, matched/missing skill counts, and prominent "Inspect Report →" buttons to instantly populate the Live Analyzer with past reports.
  - **Resume Refinement Sandbox**: Live ATS resume editor with AI before/after bullet point transformation standards (Google XYZ formula) and missing skill injectors.
  - **System Metrics & Architecture**: Displays Neon cloud PostgreSQL status, serverless driver details, and SBERT model specifications (`all-MiniLM-L6-v2`, 384 dimensions).
  - **Responsive Layout**: Sidebar navigation on desktop, mobile drawer on small screens, and "← Landing Page" return toggle.
- **`frontend/src/main.tsx`**: Implemented router managing state and URL history (`/` for Landing Page, `/dashboard` for Dashboard).
- **`frontend/app/page.tsx`**: Added `onOpenDashboard` prop to smoothly transition into the Dashboard without altering original landing page components or shaders.
- **`frontend/components/ui/navbar.tsx`**: Added "Open Dashboard →" button for direct navigation to the backend Dashboard.
- **`frontend/components/ui/hero.tsx`**: Wired "Open Dashboard →" button to trigger seamless transition to Dashboard.
- **`frontend/components/ui/builder-section.tsx`**: Added bottom "Open Dashboard →", "Analyze Now →", and "Preview" CTAs so users reaching the page footer can directly transition to the Dashboard without scrolling back to top.
- **`frontend/services/api.ts`**: Added `getRecentAnalyses()` method fetching persisted audits from `GET /api/analyses`, `getJobDescriptions()`, `createJobDescription()`, `deleteJobDescription()`, and `restoreDefaultJobs()`.
- **`backend/src/app.ts`**: Registered `GET /api/analyses`, `GET /api/jobs`, `POST /api/jobs`, `POST /api/jobs/restore-defaults`, `DELETE /api/jobs/:id` routes.
- **`backend/src/controllers/analysisController.ts`**: Upgraded `getRecentAnalyses` query limit from 10 to 50 with query parameter support (`?limit=50`).
- **`backend/src/controllers/jobController.ts`**: Implemented CRUD controller for Neon DB `job_descriptions` table (`getJobDescriptions`, `createJobDescription`, `deleteJobDescription`, `restoreDefaultJobs`).
- **`backend/src/db/neon.ts`**: Updated schema with `role` column and automated seed initialization for 4 benchmark job descriptions (`fullstack-mern`, `frontend-react`, `ai-data-engineer`, `cloud-devops`).
- **`backend/src/services/nlpService.ts`**: Fixed TypeScript typings (`fileName: string` and `Uint8Array` buffer wrapping for `Blob` construction) ensuring 100% clean `tsc` build.
- **`docs/FRONTEND-MAP.md`**: Updated with Dashboard component documentation and routing architecture.

---

## 📌 [Phase 3: Backend & NLP Engine] — 2026-09-29

### 🌐 Frontend & API Client (`frontend/`)
- **API Client Service**: Created `services/api.ts` connecting UI components to Express backend REST endpoints (`/api/resumes/upload` and `/api/analyze/match`).
- **Codebase Mapping**: Added [`docs/FRONTEND-MAP.md`](file:///d:/github/ResumeAnalyser/docs/FRONTEND-MAP.md) detailing UI components, App Router pages, and shaders.

### ⚡ Express Backend API (`backend/`)
- **Neon DB Cloud Integration**: Connected Express backend to live **Neon DB (PostgreSQL)** cloud project (`flat-wave-32425568`).
- **Schema Initialization**: Auto-created DDL tables (`resumes`, `job_descriptions`, `analyses`) in `src/db/neon.ts`.
- **FastAPI Bridge**: Implemented `src/services/nlpService.ts` to bridge uploads and match requests to Python FastAPI microservice.
- **REST Endpoints**: Implemented `POST /api/resumes/upload` and `POST /api/analyze/match` returning standardized JSON responses.
- **Codebase Mapping**: Added [`docs/BACKEND-MAP.md`](file:///d:/github/ResumeAnalyser/docs/BACKEND-MAP.md).

### 🐍 Python NLP Microservice (`nlp-service/`)
- **Document Ingestion Engine**: Implemented `app/parsers/document_parser.py` supporting PyMuPDF (PDF), python-docx (DOCX), and raw TXT extraction.
- **Enhanced Section Classification**: Fixed top contact header classification (`CONTACT` default), added strict section boundary detection for inline colons (preventing `Languages: C, Java...` from overriding major `SKILLS` section), and added `LANGUAGES` section rule in `app/preprocessing/text_cleaner.py`.
- **Expanded Taxonomy**: Added 15+ missing web, database, dev tools, and ML skills (`C`, `HTML`, `CSS`, `Bootstrap`, `Framer Motion`, `Mongoose`, `Firebase`, `Appwrite`, `Postman`, `Vite`, `NumPy`, `Pandas`, `Matplotlib`, `Scikit-learn`) in `datasets/skills_taxonomy.json`.
- **Refined Keyword Filtering**: Added web URL and generic formatting noise words (`com`, `http`, `link`, `full`, `end`) to `extract_keywords()` stop-words filter.
- **Skill Taxonomy Matcher**: Created `app/extraction/skill_extractor.py` for alias resolution (`Postgres` → `PostgreSQL`, `Neon` → `Neon DB`).
- **Matching & Scoring Engine**: Implemented `app/matching/matcher.py` with SBERT Neural Transformer (`all-MiniLM-L6-v2`) deep vector embeddings, TF-IDF fallback, 5-component weighted scoring formula ($35\%$ Skill Match, $25\%$ Semantic Sim, $15\%$ Experience, $15\%$ Keywords, $10\%$ Education), missing skills, related skills, and recommendations.
- **Unit Test Suite**: Added `tests/test_nlp_core.py` with 100% passing test assertion coverage ($4/4$ tests passed).
- **Codebase Mapping**: Added [`docs/NLP-MAP.md`](file:///d:/github/ResumeAnalyser/docs/NLP-MAP.md).

### 🛠️ Architecture & Documentation
- **Visual Architecture Guide**: Created [`docs/ARCHITECTURE.md`](file:///d:/github/ResumeAnalyser/docs/ARCHITECTURE.md) with interactive Mermaid flowcharts, tech stack breakdown, and sequence diagrams.
- **Documentation Cleanup**: Consolidated 15 fragmented spec files into `COMPLETE-BUILD-GUIDE.md` and created [`docs/README.md`](file:///d:/github/ResumeAnalyser/docs/README.md).
- **Git Security & Cleanup**: Added root `.gitignore` to prevent tracking `node_modules/`, `__pycache__/`, `venv/`, and `.env` files.

---

## 📌 Previous Commits Timeline (GitHub History)

### [`d3c7182`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/d3c7182) — 2026-09-26 21:59:01
- **feat**: Add initial resume analyzer application structure with NLP service and backend API setup.

### [`a3ee371`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/a3ee371) — 2026-09-26 21:20:03
- **docs**: Add documentation README detailing system architecture, project rules, and NLP core priorities.

### [`5767b98`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/5767b98) & [`3ab5d09`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/3ab5d09) — 2026-09-06 00:09:19
- **init**: Internal project repository sync and initializations.

### [`752effc`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/752effc) — 2026-09-06 00:02:11
- **feat**: Fix navbar redirects and route link handling.

### [`8ee5f83`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/8ee5f83) — 2026-09-05 23:55:20
- **feat**: Improve navigation bar component styling and mobile responsiveness.

### [`20345cc`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/20345cc) — 2026-09-05 23:54:54
- **feat**: Initialize React diagnostic tooling and component audit helpers.

### [`787f0b3`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/787f0b3) — 2026-09-05 10:07:11
- **feat**: Implement scroll-driven interactive pipeline visualization with Framer Motion and custom UI components.

### [`b801196`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/b801196) — 2026-09-03 23:35:17
- **feat**: Initialize project with Tailwind CSS configuration, custom hero scroll-expansion component, and base layout.

### [`a0e79db`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/a0e79db) — 2026-09-03 04:24:03
- **feat**: Enhance landing page visual components, badges, and section transitions.

### [`79f7d97`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/79f7d97) — 2026-09-03 02:13:39
- **feat**: Add initial LandingPage layout and section placeholders.

### [`6b0edd2`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/6b0edd2) — 2026-09-02 01:29:28
- **feat**: Initialize frontend project with Next.js, Tailwind CSS, and 3D graphic visualization dependencies.

### [`3726cec`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/3726cec) — 2026-09-01 21:28:01
- **change**: Restructure workspace folder hierarchy for monorepo layout.

### [`70a8874`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/70a8874) — 2026-09-01 01:21:12
- **docs**: Refactor README files across documentation packages.

### [`b5e0f29`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/b5e0f29) — 2026-09-01 01:17:59
- **docs**: Initialize project documentation including master spec, NLP pipeline, data schema, and coding standards.

### [`322338d`](https://github.com/Krishna-Agg18/ResumeAnalyser/commit/322338d) — 2026-09-01 01:08:24
- **init**: Initial commit.
