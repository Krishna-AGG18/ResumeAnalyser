# Resume Analyser Documentation

Welcome to the documentation for the **Intelligent Resume Analysis & Semantic Job Matching System**.

## 📖 Primary Documentation

- **[ARCHITECTURE.md](file:///d:/github/ResumeAnalyser/docs/ARCHITECTURE.md)**: Visual system architecture diagrams, tech stack breakdown, project structure, sequence flows, and architectural principles.
- **[COMPLETE-BUILD-GUIDE.md](file:///d:/github/ResumeAnalyser/docs/COMPLETE-BUILD-GUIDE.md)**: The comprehensive single source of truth for the system architecture, NLP engine design, data schemas, REST API contracts, frontend/backend integration, evaluation protocol, and step-by-step implementation guide.
- **[Root README.md](file:///d:/github/ResumeAnalyser/README.md)**: High-level overview, key features, technology stack, and installation guide.

---

## ⚡ Quick Architecture & Specification Summary

### System Stack & Responsibilities

| Layer | Technology | Primary Responsibility |
|---|---|---|
| **Frontend** | Next.js, TypeScript, Tailwind CSS | Builder UI, file upload, results visualization, interactive analysis reports |
| **Backend API** | Node.js, Express, TypeScript | REST endpoints, request validation, Neon DB persistence, orchestration |
| **NLP Service** | Python, FastAPI | Document parsing, text preprocessing, entity/skill extraction, SBERT embeddings, similarity scoring |
| **Database** | Neon DB (PostgreSQL) | Stores resumes, job descriptions, analysis snapshots, skills taxonomy, resume versions |

### Compatibility Score Formula

$$\text{Score} = 0.35 \times \text{Skill Match} + 0.25 \times \text{Semantic Similarity} + 0.15 \times \text{Experience Match} + 0.15 \times \text{Keyword Coverage} + 0.10 \times \text{Education Match}$$

### Core Design Rules

1. **Academic Core First**: The NLP pipeline and matching engine are built using transparent, measurable NLP techniques (spaCy, SBERT, cosine similarity)—not opaque LLM prompts.
2. **Explainable Results**: All scores break down into component metrics, matched skills, missing skills, related skills, and weak evidence spans.
3. **No Fact Invention**: Recommendations and bullet point suggestions never invent experience or qualifications.
