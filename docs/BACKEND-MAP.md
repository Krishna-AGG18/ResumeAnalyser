# ⚡ Express Backend Codebase Map (`backend/`)

> **Node.js & Express REST API Orchestrator**  
> Comprehensive guide to all backend files, routes, Neon DB schemas, and service bridges in `backend/`.

---

## 📂 Directory & File Overview

```text
backend/
├── src/
│   ├── server.ts                 # Express application entry point & Neon DB initialization
│   ├── app.ts                    # Express app configuration, CORS, Multer middleware, & API routes
│   ├── db/
│   │   └── neon.ts               # Neon DB (@neondatabase/serverless) connection client & DDL table schemas
│   ├── services/
│   │   └── nlpService.ts         # Service bridge calling Python FastAPI endpoints (/extract/resume, /match)
│   └── controllers/
│       ├── resumeController.ts   # Route controller for file upload & resume extraction
│       └── analysisController.ts # Route controller for resume–job matching & scoring
├── package.json                  # Node.js dependencies (@neondatabase/serverless, express, multer, tsx, typescript)
└── tsconfig.json                 # TypeScript compiler configuration
```

---

## 📑 File-by-File Detailed Responsibilities

### `src/server.ts`
- **Purpose**: Server entry point.
- **Key Functions**:
  - Invokes `initNeonDatabase()` to ensure Neon DB tables exist.
  - Listens on `PORT` (default `5000`) and logs startup status.

### `src/app.ts`
- **Purpose**: Express application configuration and route definitions.
- **Key Middleware & Routes**:
  - `cors()`: Enables CORS for frontend communication.
  - `express.json()`: Parses incoming JSON request bodies.
  - `multer({ storage: memoryStorage() })`: In-memory file upload middleware.
  - `GET /api/health`: Health check endpoint.
  - `POST /api/resumes/upload`: Handled by `uploadAndExtractResume` controller.
  - `POST /api/analyze/match`: Handled by `matchResumeAndJob` controller.

### `src/db/neon.ts`
- **Purpose**: Database connection and relational schema definition for **Neon DB (PostgreSQL)**.
- **Key Exports & Functions**:
  - `sql`: Neon serverless SQL query client initialized with `DATABASE_URL`.
  - `initNeonDatabase()`: Executes SQL `CREATE TABLE IF NOT EXISTS` queries for:
    1. `resumes`: `(id, file_name, raw_text, sections JSONB, skills JSONB, created_at)`
    2. `job_descriptions`: `(id, title, raw_text, required_skills JSONB, created_at)`
    3. `analyses`: `(id, resume_id, job_id, overall_score, component_scores JSONB, matched_skills JSONB, missing_skills JSONB, related_skills JSONB, recommendations JSONB, created_at)`

### `src/services/nlpService.ts`
- **Purpose**: HTTP client bridge between Express and Python FastAPI NLP service (`http://127.0.0.1:8000/api/v1`).
- **Key Methods**:
  - `extractResume(fileBuffer, fileName)`: Converts buffer to FormData and calls FastAPI `POST /extract/resume`.
  - `matchResumeAndJob(resumeText, jobDescription)`: Sends JSON body to FastAPI `POST /match` and returns score breakdown.

### `src/controllers/resumeController.ts`
- **Purpose**: Controller handling document uploads and resume parsing.
- **Key Functions**:
  - `uploadAndExtractResume(req, res)`:
    1. Validates uploaded file from `req.file`.
    2. Calls `NLPService.extractResume()`.
    3. Generates unique `resumeId`.
    4. Inserts record into Neon DB `resumes` table.
    5. Returns standard JSON response `{ data, error, meta }`.

### `src/controllers/analysisController.ts`
- **Purpose**: Controller handling matching and explainable analysis generation.
- **Key Functions**:
  - `matchResumeAndJob(req, res)`:
    1. Validates `resumeText` and `jobDescription` from request body.
    2. Calls `NLPService.matchResumeAndJob()`.
    3. Generates unique `analysisId`.
    4. Inserts result into Neon DB `analyses` table.
    5. Returns standard JSON response with overall score, component scores, matched/missing skills, related skills, and recommendations.

### `package.json`
- **Dependencies**: `@neondatabase/serverless`, `express`, `multer`, `cors`, `dotenv`.
- **Dev Dependencies**: `tsx` (TypeScript executor with watch mode), `@types/express`, `@types/multer`, `typescript`.

### `tsconfig.json`
- Configures NodeNext module resolution, ES2022 output, and strict mode typing.
