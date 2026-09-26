# 📐 System Architecture

> **Intelligent Resume Analysis & Semantic Job Matching System**  
> High-level overview of the project structure, tech stack, microservices, and end-to-end data pipeline.

![Architecture Status](https://img.shields.io/badge/Architecture-Modular%20%26%20Scalable-6366f1?style=for-the-badge&logo=diagrams.net)
![Stack](https://img.shields.io/badge/Stack-Next.js%20%7C%20Express%20%7C%20FastAPI%20%7C%20Neon%20DB-0EA5E9?style=for-the-badge)
![NLP Engine](https://img.shields.io/badge/NLP-spaCy%20%2B%20SBERT%20%2B%20PyMuPDF-10B981?style=for-the-badge)

---

## `01` System Overview

A visual overview of how the application is structured into decoupled microservices, and how data moves between the client, backend orchestrator, NLP computation engine, and persistence layer.

```mermaid
graph LR
    %% Custom Styles
    classDef client fill:#EFF6FF,stroke:#3B82F6,stroke-width:2px,color:#1E3A8A;
    classDef frontend fill:#F0FDF4,stroke:#22C55E,stroke-width:2px,color:#14532D;
    classDef backend fill:#FEF3C7,stroke:#F59E0B,stroke-width:2px,color:#78350F;
    classDef nlp fill:#F3E8FF,stroke:#A855F7,stroke-width:2px,color:#581C87;
    classDef db fill:#ECFEFF,stroke:#06B6D4,stroke-width:2px,color:#164E63;

    subgraph ClientLayer ["📱 Client Layer"]
        Client["💻 Web Browser<br/><b>User Interface</b>"]:::client
    end

    subgraph ApplicationLayer ["🌐 Web & Orchestration Layer"]
        FrontendUI["🎨 Next.js 14 App<br/><b>React & Tailwind CSS</b>"]:::frontend
        ExpressAPI["⚡ Express API Backend<br/><b>Node.js & TypeScript</b>"]:::backend
    end

    subgraph NLPLayer ["🧠 Intelligent NLP Engine Layer"]
        FastAPI["🐍 FastAPI Microservice<br/><b>Python 3.10+</b>"]:::nlp
        Parser["📄 Document Ingestion<br/><b>PyMuPDF & python-docx</b>"]:::nlp
        NLPProcessor["🔍 Entity & Skill Extractor<br/><b>spaCy & PhraseMatcher</b>"]:::nlp
        SemanticEngine["📐 Similarity Engine<br/><b>SentenceTransformers (SBERT)</b>"]:::nlp
    end

    subgraph DataLayer ["🗄️ Persistence Layer"]
        NeonDB[("🐘 Neon DB (PostgreSQL)<br/><b>Resumes, JDs & Analyses</b>")]:::db
    end

    Client -->|HTTPS / REST| FrontendUI
    FrontendUI -->|API Requests| ExpressAPI
    ExpressAPI -->|REST JSON Payloads| FastAPI
    ExpressAPI <-->|SQL / Drizzle ORM| NeonDB
    
    FastAPI --> Parser
    FastAPI --> NLPProcessor
    FastAPI --> SemanticEngine
```

---

## `02` Tech Stack

Tools, frameworks, and libraries powering each tier of the platform:

| Component | Technology | Logo / Badge | Purpose & Role |
|---|---|---|---|
| **Frontend Framework** | Next.js 14 & React 18 | `Next.js` | Server-rendered React views, interactive resume builder, dynamic visualizations |
| **UI & Styling** | Tailwind CSS & Lucide Icons | `Tailwind` | Modern, responsive interface design system & visual components |
| **Visualizations** | Recharts & Framer Motion | `Recharts` | Interactive breakdown charts for scores, skill gaps, and keyword radars |
| **API Orchestrator** | Node.js & Express | `Express` | REST routing, file upload handling, request validation & Neon DB coordination |
| **NLP Microservice** | Python 3.10 & FastAPI | `FastAPI` | High-performance NLP computation, embedding generation & document parsing |
| **Document Parsers** | PyMuPDF & python-docx | `PyMuPDF` | Extract raw text, line layouts, and section blocks from PDF, DOCX, & TXT files |
| **Linguistic NLP** | spaCy & NLTK | `spaCy` | POS tagging, lemmatization, section detection & custom Named Entity Recognition (NER) |
| **Semantic Matching** | Sentence-Transformers (SBERT) | `PyTorch` | Transformer vector embeddings (`all-MiniLM-L6-v2`) & cosine similarity scoring |
| **Database** | Neon DB (Serverless Postgres) | `Neon DB` | Relational cloud database for storing resume versions, job descriptions, taxonomy, & analysis reports |

---

## `03` Project Structure

Simplified view of the monorepo workspace layout:

```text
ResumeAnalyser/
├── 🌐 frontend/                  # Next.js 14 Web Application
│   ├── app/                      # Next.js App Router pages (Builder, Dashboard, Results)
│   ├── components/               # UI components (Radar charts, Editor, ScoreCard)
│   ├── services/                 # API client services & TypeScript fetch wrappers
│   └── types/                    # Frontend TypeScript data interfaces
│
├── ⚡ backend/                   # Node.js + Express API Backend
│   ├── src/
│   │   ├── controllers/          # Route handlers (Resumes, Jobs, Analysis)
│   │   ├── services/             # Orchestration & FastAPI NLP service bridge
│   │   ├── db/                   # Neon DB client & migration schemas
│   │   └── middleware/           # File upload (Multer) & validation middleware
│   └── package.json
│
├── 🐍 nlp-service/               # Python FastAPI Academic NLP Engine
│   ├── app/
│   │   ├── api/                  # FastAPI router endpoints (/extract, /match)
│   │   ├── parsers/              # PyMuPDF & DOCX text extractors
│   │   ├── preprocessing/        # Text cleaning, normalization & section splitters
│   │   ├── extraction/           # spaCy NER & skill taxonomy matcher
│   │   ├── matching/             # SBERT embedding calculator & cosine similarity
│   │   └── models/               # Data structures & pydantic schemas
│   ├── datasets/                 # Skill taxonomy & evaluation benchmarks
│   └── requirements.txt
│
└── 📖 docs/                      # Architectural & Build Specifications
    ├── README.md                 # Documentation overview & index
    ├── ARCHITECTURE.md           # Visual architecture & flow diagrams (this document)
    └── COMPLETE-BUILD-GUIDE.md   # Exhaustive step-by-step technical spec
```

---

## `04` End-to-End Data Flow

How data moves from document upload to an explainable compatibility report:

```mermaid
sequenceDiagram
    autonumber
    actor User as 👤 User / Candidate
    participant UI as 🎨 Next.js Frontend
    participant API as ⚡ Express Backend
    participant DB as 🐘 Neon DB (Postgres)
    participant NLP as 🐍 FastAPI NLP Engine

    User->>UI: Upload Resume (PDF/DOCX) + Paste Job Description
    UI->>API: POST /api/analyze/match (Multipart / JSON)
    API->>DB: Store Raw Resume Snapshot & JD Record
    API->>NLP: Forward Parsed Text Snapshot & JD Payload
    
    rect rgb(243, 232, 255)
        note over NLP: 🧠 NLP Computation Steps
        NLP->>NLP: 1. Text Parsing & Section Classification
        NLP->>NLP: 2. spaCy NER & Skill Taxonomy Extraction
        NLP->>NLP: 3. Compute SBERT Sentence Embeddings
        NLP->>NLP: 4. Calculate Dual Matching (Lexical + Semantic)
        NLP->>NLP: 5. Generate Skill Gap Analysis & Advice
    end
    
    NLP-->>API: Return Structured Analysis JSON & Evidence Spans
    API->>DB: Save Analysis Record & Score History
    API-->>UI: Return Analysis Payload (Score: 85%, Skill Gaps, Radar)
    UI-->>User: Render Interactive Visual ScoreCard & Recommendations
```

---

## `05` Scoring Formula & Weight Distribution

The system calculates a proposed **Resume–Job Compatibility Score** using a weighted composite formula:

```math
\text{Compatibility Score} = 0.35 \times \mathcal{S}_{\text{skill}} + 0.25 \times \mathcal{S}_{\text{semantic}} + 0.15 \times \mathcal{S}_{\text{experience}} + 0.15 \times \mathcal{S}_{\text{keyword}} + 0.10 \times \mathcal{S}_{\text{education}}
```

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│                       COMPONENT WEIGHT DISTRIBUTION                         │
├─────────────────────────────────────────────────────────────────────────────┤
│ 🎯 Skill Match          [35%] ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■           │
│ 📐 Semantic Similarity  [25%] ■■■■■■■■■■■■■■■■■■■■■■■                       │
│ 💼 Experience Match     [15%] ■■■■■■■■■■■■■                                 │
│ 🔍 Keyword Coverage     [15%] ■■■■■■■■■■■■■                                 │
│ 🎓 Education Match      [10%] ■■■■■■■■■■                                    │
└─────────────────────────────────────────────────────────────────────────────┘
```

> [!TIP]
> **Explainable AI Principle**: Unlike opaque ATS models or raw LLM outputs, every component score is accompanied by extracted text spans, matched skills, missing skills, and related skill mappings.

---

## `06` Architectural Guarantees & Best Practices

- [x] **Decoupled Architecture**: Separation of concerns between UI presentation (Next.js), REST orchestration (Express), and academic NLP computation (FastAPI).
- [x] **Serverless Cloud Database**: High performance, instant branching, and auto-scaling persistence powered by **Neon DB (PostgreSQL)**.
- [x] **Deterministic NLP Core**: Transparent, reproducible scoring using spaCy, taxonomy matching, and SentenceTransformers (SBERT)—never uncalibrated LLM prompts.
- [x] **Evidence Preservation**: Raw document text is stored separately from extracted entities and normalized sections.
- [x] **Fact-Grounded Feedback**: Recommendations highlight missing evidence without hallucinating or inventing user qualifications.
- [x] **Extensible Taxonomy**: Skill taxonomy and model weights are externalized and version-controlled for continuous evaluation.
