# Intelligent Resume Analysis & Semantic Job Matching System

An NLP-powered resume intelligence platform that combines **resume building, resume parsing, information extraction, semantic job matching, skill-gap detection, and explainable resume recommendations**.

The system uses Natural Language Processing to transform unstructured resumes and job descriptions into structured information and determine how well a candidate's profile aligns with a target job.

> 📜 **Project Version History**: View complete version timeline and git commit history in [`CHANGELOG.md`](file:///d:/github/ResumeAnalyser/CHANGELOG.md).

---

## 📌 Project Overview

Traditional resume builders primarily focus on document creation, while conventional resume screeners often rely heavily on keyword matching.

This project combines both approaches into an **NLP-first Resume Intelligence System**.

The platform allows users to:

- Build professional resumes
- Upload existing PDF/DOCX resumes
- Automatically extract resume information
- Identify resume sections
- Extract skills and entities
- Analyze job descriptions
- Perform semantic resume–job matching
- Calculate an explainable compatibility score
- Identify missing or weakly represented skills
- Receive resume improvement suggestions
- Generate a structured analysis report

The core academic component is the **NLP pipeline**, while the Resume Builder provides the application layer around it.

---

# 🎯 Objectives

The primary objectives of the project are:

1. Extract meaningful information from unstructured resumes.
2. Automatically identify important resume sections and entities.
3. Extract technical and professional skills from resumes and job descriptions.
4. Compare resumes with job descriptions using both traditional and modern NLP techniques.
5. Perform semantic matching instead of relying exclusively on exact keyword matches.
6. Identify missing and weakly represented skills.
7. Generate an explainable Resume–Job Compatibility Score.
8. Provide actionable recommendations for improving resume relevance.

---

# ✨ Key Features

## Resume Builder

- Create resumes from structured information
- Personal information
- Education
- Work experience
- Projects
- Skills
- Certifications
- Achievements
- Multiple resume templates
- Resume preview
- PDF generation
- Resume versioning

## Resume Analyzer

Upload:

- PDF
- DOCX
- TXT

The system automatically performs:

- Text extraction
- Text cleaning
- Section detection
- Named Entity Recognition
- Skill extraction
- Education extraction
- Experience extraction
- Keyword extraction

## Job Description Analyzer

Extracts:

- Required skills
- Preferred skills
- Experience requirements
- Educational requirements
- Responsibilities
- Important keywords
- Relevant semantic information

## Semantic Job Matching

The system compares a resume and job description using:

- Keyword matching
- Skill matching
- Sentence embeddings
- Cosine similarity
- Semantic similarity

This allows the system to identify related concepts even when the exact wording differs.

## Skill Gap Detection

Identifies:

- Matched skills
- Missing skills
- Weakly represented skills
- Related skills

Example:

```text
Job Requirements
├── Python       ✓
├── FastAPI      ✓
├── PostgreSQL   ✓
├── Docker       ✗
└── AWS          ✗
```

## Explainable Compatibility Score

Instead of producing a single unexplained number, the system provides a breakdown:

```text
Overall Compatibility       82%

Skill Match                 88%
Semantic Similarity         86%
Experience Relevance        79%
Keyword Coverage            81%
Education Match             95%
```

## Resume Improvement

The system can identify:

- Weak bullet points
- Missing technologies
- Poorly described projects
- Lack of measurable impact
- Missing relevant keywords
- Areas where experience could be described more effectively

---

# 🧠 NLP Pipeline

The NLP pipeline is the core of the project.

```text
                  Resume / Job Description
                            │
                            ▼
                    Document Parsing
                            │
                            ▼
                    Text Extraction
                            │
                            ▼
                    Text Preprocessing
                            │
                            ▼
                    Section Detection
                            │
                            ▼
                  Linguistic Processing
                            │
              ┌─────────────┼─────────────┐
              ▼             ▼             ▼
             POS           NER        Tokenization
              │             │             │
              └─────────────┼─────────────┘
                            ▼
                    Skill Extraction
                            │
                            ▼
                  Information Extraction
                            │
                            ▼
                    Keyword Extraction
                            │
                            ▼
                  Sentence Embeddings
                            │
                            ▼
                  Semantic Similarity
                            │
                            ▼
                     Skill Matching
                            │
                            ▼
                    Gap Detection
                            │
                            ▼
                    Scoring Engine
                            │
                            ▼
                Explainable Recommendations
```

---

# 🏗️ System Architecture

> 📖 **Full Visual Architecture Document**: For detailed interactive Mermaid flowcharts, tech stack breakdown, project structure, sequence diagrams, and mathematical scoring formulas, view [`docs/ARCHITECTURE.md`](file:///d:/github/ResumeAnalyser/docs/ARCHITECTURE.md).

```text
                         ┌───────────────────────┐
                         │       Next.js         │
                         │       Frontend        │
                         └───────────┬───────────┘
                                     │
                                REST / JSON
                                     │
                                     ▼
                         ┌───────────────────────┐
                         │    Node.js / Express  │
                         │       Backend API     │
                         └───────────┬───────────┘
                                     │
              ┌──────────────────────┼──────────────────────┐
              │                      │                      │
              ▼                      ▼                      ▼
        ┌───────────┐          ┌────────────┐       ┌──────────────┐
        │  MongoDB  │          │   Storage  │       │ NLP Service  │
        │ Database  │          │ PDF / DOCX │       │ Python/FastAPI│
        └───────────┘          └────────────┘       └──────┬───────┘
                                                           │
                                                           ▼
                                             ┌─────────────────────────┐
                                             │     NLP Processing      │
                                             └────────────┬────────────┘
                                                          │
                            ┌─────────────────────────────┼─────────────────────────────┐
                            │                             │                             │
                            ▼                             ▼                             ▼
                     Preprocessing                  Extraction                    Matching
                            │                             │                             │
                            ▼                             ▼                             ▼
                      spaCy / NLTK                NER / Skills                    SBERT
                            │                             │                             │
                            └─────────────────────────────┼─────────────────────────────┘
                                                          │
                                                          ▼
                                                   Scoring Engine
                                                          │
                                     ┌────────────────────┼────────────────────┐
                                     ▼                    ▼                    ▼
                                Skill Match        Semantic Match        Skill Gap
                                     │                    │                    │
                                     └────────────────────┼────────────────────┘
                                                          ▼
                                                Explainable Analysis
                                                          │
                                                          ▼
                                                     Frontend UI
```

---

# 🧩 Technology Stack

## Frontend

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| TypeScript | Type safety |
| Tailwind CSS | UI styling |
| Recharts | Analysis visualizations |

## Backend

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API |
| TypeScript | Backend type safety |
| JWT | Authentication |
| Multer | File uploads |

## NLP Service

| Technology | Purpose |
|---|---|
| Python | NLP ecosystem |
| FastAPI | NLP API service |
| spaCy | NLP processing / NER |
| NLTK | Traditional NLP |
| scikit-learn | Classification / TF-IDF |
| Sentence Transformers | Semantic embeddings |
| Hugging Face Transformers | Transformer-based NLP |
| NumPy | Numerical processing |
| pandas | Dataset processing |

## Document Processing

| Technology | Purpose |
|---|---|
| PyMuPDF | PDF text extraction |
| python-docx | DOCX extraction |

## Database & Search

| Technology | Purpose |
|---|---|
| MongoDB | Application database |
| FAISS | Local vector similarity search |

---

# 📁 Project Structure

```text
resume-intelligence/
│
├── frontend/
│   ├── app/
│   │   ├── dashboard/
│   │   ├── builder/
│   │   ├── analyzer/
│   │   ├── jobs/
│   │   └── results/
│   │
│   ├── components/
│   │   ├── ResumeEditor/
│   │   ├── ResumePreview/
│   │   ├── FileUploader/
│   │   ├── ScoreCard/
│   │   ├── SkillMatch/
│   │   ├── SkillGap/
│   │   └── AnalysisChart/
│   │
│   ├── services/
│   │   ├── api.ts
│   │   ├── resume.ts
│   │   └── analysis.ts
│   │
│   └── types/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── auth.controller.ts
│   │   │   ├── resume.controller.ts
│   │   │   ├── job.controller.ts
│   │   │   └── analysis.controller.ts
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.routes.ts
│   │   │   ├── resume.routes.ts
│   │   │   ├── job.routes.ts
│   │   │   └── analysis.routes.ts
│   │   │
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── Resume.ts
│   │   │   ├── JobDescription.ts
│   │   │   └── Analysis.ts
│   │   │
│   │   ├── services/
│   │   │   ├── resume.service.ts
│   │   │   ├── analysis.service.ts
│   │   │   └── nlp.service.ts
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.ts
│   │   │   └── upload.ts
│   │   │
│   │   └── app.ts
│   │
│   └── package.json
│
├── nlp-service/
│   ├── app/
│   │   ├── main.py
│   │   │
│   │   ├── api/
│   │   │   └── routes.py
│   │   │
│   │   ├── parsers/
│   │   │   ├── pdf_parser.py
│   │   │   └── docx_parser.py
│   │   │
│   │   ├── preprocessing/
│   │   │   ├── cleaner.py
│   │   │   └── tokenizer.py
│   │   │
│   │   ├── extraction/
│   │   │   ├── section_extractor.py
│   │   │   ├── skill_extractor.py
│   │   │   ├── education_extractor.py
│   │   │   └── experience_extractor.py
│   │   │
│   │   ├── models/
│   │   │   ├── ner.py
│   │   │   ├── embeddings.py
│   │   │   └── classifier.py
│   │   │
│   │   ├── matching/
│   │   │   ├── similarity.py
│   │   │   ├── skill_matcher.py
│   │   │   └── scorer.py
│   │   │
│   │   └── utils/
│   │
│   ├── datasets/
│   ├── notebooks/
│   │   ├── preprocessing.ipynb
│   │   ├── skill_extraction.ipynb
│   │   └── evaluation.ipynb
│   │
│   └── requirements.txt
│
├── docs/
│   ├── architecture.md
│   ├── api.md
│   └── methodology.md
│
├── .env.example
├── .gitignore
└── README.md
```

---

# 🔄 API Flow

The system uses a microservice-style architecture.

### Resume Upload

```text
Client
  │
  │ POST /api/resumes/upload
  ▼
Express Backend
  │
  │ Send document
  ▼
Python NLP Service
  │
  ├── Parse document
  ├── Clean text
  ├── Detect sections
  ├── Extract entities
  ├── Extract skills
  └── Generate embeddings
  │
  ▼
Structured Resume JSON
  │
  ▼
Express Backend
  │
  ▼
MongoDB
```

### Resume–Job Analysis

```text
Client
  │
  │ POST /api/analyze/match
  ▼
Express Backend
  │
  ▼
NLP Service
  │
  ├── Analyze Resume
  ├── Analyze JD
  ├── Extract Skills
  ├── Generate Embeddings
  ├── Calculate Similarity
  ├── Match Skills
  └── Detect Gaps
  │
  ▼
Scoring Engine
  │
  ▼
Analysis JSON
  │
  ▼
Frontend Dashboard
```

---

# 🔌 API Endpoints

## Authentication

```text
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
```

## Resume

```text
POST   /api/resumes
GET    /api/resumes
GET    /api/resumes/:id
PUT    /api/resumes/:id
DELETE /api/resumes/:id
POST   /api/resumes/upload
```

## Job Descriptions

```text
POST   /api/jobs
GET    /api/jobs
GET    /api/jobs/:id
DELETE /api/jobs/:id
```

## Analysis

```text
POST   /api/analyze/resume
POST   /api/analyze/job
POST   /api/analyze/match
GET    /api/analysis/:id
```

---

# 🧮 Compatibility Scoring

The system uses a weighted scoring model.

The initial proposed formula is:

```text
Compatibility Score =

0.35 × Skill Match
+ 0.25 × Semantic Similarity
+ 0.15 × Experience Match
+ 0.15 × Keyword Coverage
+ 0.10 × Education Match
```

All individual components are normalized to a range of `0–100`.

### Example

```text
Skill Match          = 88
Semantic Similarity  = 86
Experience Match     = 79
Keyword Coverage     = 81
Education Match      = 95

Final Score = 85.1
```

The weights are configurable and can be adjusted after evaluation against a labelled dataset.

> **Note:** This score represents the scoring methodology proposed by this project and should not be interpreted as an official score used by commercial ATS platforms.

---

# 🔬 NLP Techniques

The project intentionally combines **traditional NLP** with **modern transformer-based NLP**.

## Traditional NLP

- Tokenization
- Sentence segmentation
- Stop-word handling
- Lemmatization
- Part-of-Speech tagging
- N-grams
- TF-IDF

## Information Extraction

- Named Entity Recognition
- Custom entity recognition
- Skill extraction
- Education extraction
- Experience extraction
- Section classification
- Keyword extraction

## Machine Learning

- TF-IDF
- Logistic Regression
- Classification
- Precision
- Recall
- F1-score

## Modern NLP

- Transformer embeddings
- Sentence-BERT
- Semantic similarity
- Cosine similarity
- Semantic skill matching

---

# 🧠 Skill Extraction Strategy

Skill extraction follows a hybrid approach rather than relying on exact keyword matching.

```text
                    Resume Text
                         │
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
     Phrase Match     Custom NER    Semantic Match
          │              │              │
          └──────────────┼──────────────┘
                         ▼
                  Canonical Skill
                         │
                         ▼
                  Skill Taxonomy
```

A skill taxonomy can contain categories such as:

```text
Programming Languages
├── Python
├── Java
├── JavaScript
└── C++

Frameworks
├── React
├── Next.js
├── Express
└── Django

Databases
├── MongoDB
├── PostgreSQL
└── MySQL

Cloud
├── AWS
├── Azure
└── GCP

DevOps
├── Docker
├── Kubernetes
└── CI/CD
```

Synonyms and variations are mapped to canonical skills.

Example:

```text
Postgres
PostgreSQL
Postgre SQL
```

→

```text
PostgreSQL
```

---

# 🤖 Semantic Matching

Keyword matching alone can fail when two texts express the same idea using different wording.

For example:

```text
Resume:
"Developed backend APIs using Node.js."

Job Description:
"Experience with server-side development using Node.js."
```

Instead of comparing strings directly, the system generates embeddings:

```text
Resume Sentence
      │
      ▼
Sentence-BERT
      │
      ▼
Embedding Vector


Job Sentence
      │
      ▼
Sentence-BERT
      │
      ▼
Embedding Vector
```

The vectors are compared using cosine similarity.

```text
Cosine Similarity → 0.90
```

A high score indicates strong semantic similarity.

---

# 📊 Evaluation

Evaluation is an important part of the NLP component.

## Named Entity Recognition

Metrics:

- Precision
- Recall
- F1-score

## Skill Extraction

Metrics:

- Precision
- Recall
- F1-score

## Section Classification

Metrics:

- Accuracy
- Precision
- Recall
- F1-score

## Resume–Job Matching

Create labelled resume–job pairs:

```text
Resume A + Job 1 → Relevant
Resume A + Job 2 → Irrelevant
Resume B + Job 1 → Relevant
Resume B + Job 3 → Partially Relevant
```

Evaluate matching performance using:

- Accuracy
- Precision
- Recall
- F1-score

## Semantic Similarity

Human-labelled similarity scores can be compared with model-generated similarity scores.

---

# 📚 Dataset

The project can use a combination of:

1. Public resume datasets
2. Public job-description datasets
3. Public skill taxonomies
4. Manually annotated resume samples
5. Manually labelled resume–job pairs

A custom evaluation dataset should contain examples covering:

- Different resume formats
- Different industries
- Different experience levels
- Technical and non-technical roles
- Different ways of expressing the same skill

---

# 🛠️ Local Development Setup

## Prerequisites

Install:

- Node.js
- npm
- Python 3.10+
- MongoDB
- Git

---

## 1. Clone the repository

```bash
git clone <repository-url>
cd resume-intelligence
```

---

## 2. Setup frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 3. Setup backend

```bash
cd backend
npm install
npm run dev
```

---

## 4. Setup NLP service

```bash
cd nlp-service

python -m venv venv
```

### Windows

```bash
venv\Scripts\activate
```

### Linux/macOS

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the NLP service:

```bash
uvicorn app.main:app --reload --port 8000
```

---

# 🔐 Environment Variables

Create `.env` files according to the environment.

Example:

```env
# Backend
PORT=5000
MONGODB_URI=mongodb://localhost:27017/resume-intelligence
JWT_SECRET=your_secret

# NLP
NLP_SERVICE_URL=http://localhost:8000

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Never commit actual secrets to Git.

Use:

```text
.env
.env.local
```

in `.gitignore`.

---

# 🚀 Development Workflow

```text
1. User creates/uploads resume
             ↓
2. Resume stored
             ↓
3. NLP processing triggered
             ↓
4. Resume converted into structured representation
             ↓
5. User provides Job Description
             ↓
6. JD processed through NLP pipeline
             ↓
7. Skills and entities extracted
             ↓
8. Semantic embeddings generated
             ↓
9. Resume ↔ JD similarity calculated
             ↓
10. Skills matched
             ↓
11. Missing skills identified
             ↓
12. Compatibility score generated
             ↓
13. Recommendations generated
             ↓
14. Results displayed in dashboard
```

---

# 📱 Example Analysis

### Input

```text
Resume:
Software developer with experience building REST APIs
using Node.js, Express and MongoDB.

Job Description:
Looking for a backend developer experienced in Node.js,
Express, MongoDB, Docker and AWS.
```

### Output

```text
Overall Compatibility
82%
```

### Matched Skills

```text
✓ Node.js
✓ Express
✓ MongoDB
```

### Missing Skills

```text
✗ Docker
✗ AWS
```

### Semantic Analysis

```text
Semantic Similarity
86%
```

### Recommendations

```text
1. Add Docker experience if applicable.
2. Highlight backend/API development experience.
3. Mention measurable impact of backend projects.
4. Add cloud deployment experience if applicable.
```

---

# 🧪 Research / Academic Component

The project is designed to demonstrate concepts from the NLP curriculum while also incorporating modern NLP approaches.

### Research questions

1. How accurately can NLP techniques extract structured information from resumes?
2. How effective is traditional keyword matching compared with semantic similarity?
3. Can sentence embeddings improve resume–job matching?
4. How accurately can the system identify missing skills?
5. Which combination of features produces the most reliable compatibility score?

### Possible experiment

Compare:

```text
Method 1
TF-IDF + Cosine Similarity

vs.

Method 2
Skill-based Matching

vs.

Method 3
Sentence-BERT Semantic Similarity

vs.

Method 4
Hybrid Approach
```

The expected result is that the **hybrid approach** provides better matching because it combines explicit skill evidence with semantic information.

---

# 📈 Future Scope

Potential future improvements include:

- Fine-tuned transformer models
- Custom resume NER model
- Multilingual resume support
- OCR for scanned resumes
- Job recommendation
- Career roadmap generation
- Skill demand analysis
- Salary prediction
- Resume version comparison
- LinkedIn/profile analysis
- Personalized career recommendations
- Advanced vector database
- Explainable AI techniques
- Learning-resource recommendations based on skill gaps

---

# ⚠️ Limitations

The system may have limitations involving:

- Highly unusual resume formats
- Scanned/image-based PDFs without OCR
- Ambiguous skill names
- Implicit skills that are not explicitly mentioned
- Domain-specific terminology
- Incomplete job descriptions
- Subjective relevance between experience and job requirements

The compatibility score should therefore be treated as an **assistive analytical measure**, not an automated hiring decision.

---

# 🔒 Privacy

Resumes may contain sensitive personal information.

A production implementation should:

- Encrypt uploaded documents
- Secure API communication
- Restrict access to user-owned resumes
- Avoid unnecessary data retention
- Provide resume deletion
- Protect personally identifiable information
- Never use uploaded resumes for model training without appropriate consent

---

# 🎓 Academic Value

This project demonstrates practical implementation of:

```text
Natural Language Processing
        +
Machine Learning
        +
Information Extraction
        +
Named Entity Recognition
        +
Text Classification
        +
Semantic Similarity
        +
Transformer Models
        +
Explainable Scoring
        +
Full-Stack Engineering
```

The project therefore serves both as an **NLP implementation** and as a complete software application.

---

# 🗺️ Development Roadmap

## Phase 1 — Foundation

- [ ] Project setup
- [ ] Frontend
- [ ] Backend
- [ ] MongoDB
- [ ] Authentication
- [ ] Basic resume builder

## Phase 2 — Resume Processing

- [ ] PDF parsing
- [ ] DOCX parsing
- [ ] Text cleaning
- [ ] Section detection
- [ ] Basic entity extraction

## Phase 3 — NLP

- [ ] Tokenization
- [ ] Lemmatization
- [ ] POS tagging
- [ ] NER
- [ ] TF-IDF
- [ ] Section classifier
- [ ] Skill extraction

## Phase 4 — Semantic Matching

- [ ] Sentence-BERT
- [ ] Embedding generation
- [ ] Cosine similarity
- [ ] Skill matching
- [ ] JD analysis
- [ ] Skill gap detection

## Phase 5 — Intelligence

- [ ] Compatibility scoring
- [ ] Explainable analysis
- [ ] Resume recommendations
- [ ] Resume improvement
- [ ] Analysis dashboard

## Phase 6 — Evaluation

- [ ] Dataset preparation
- [ ] Annotation
- [ ] Model evaluation
- [ ] Precision/Recall/F1
- [ ] Baseline comparison
- [ ] Error analysis

## Phase 7 — Deployment

- [ ] Production configuration
- [ ] API security
- [ ] Database deployment
- [ ] Frontend deployment
- [ ] NLP service deployment
- [ ] Monitoring

---

# 📄 Project Structure Philosophy

The project intentionally separates:

```text
Application Layer
        │
        ├── Next.js
        ├── Express
        └── MongoDB
               
        ↓

NLP Layer
        │
        ├── Preprocessing
        ├── Extraction
        ├── Classification
        ├── Embeddings
        ├── Matching
        └── Scoring
```

This allows the NLP pipeline to be independently developed, tested, evaluated, and improved without tightly coupling it to the frontend.

---

# 👥 Team Responsibilities

For a team project, responsibilities can be divided into:

### NLP Team

- Dataset preparation
- Preprocessing
- NER
- Skill extraction
- Classification
- Embeddings
- Semantic matching
- Evaluation

### Backend Team

- REST APIs
- Authentication
- Database
- File handling
- NLP service integration

### Frontend Team

- Resume builder
- Resume templates
- Analyzer dashboard
- Charts
- Results visualization
- UX

### Integration / Research

- System architecture
- Experiments
- Baseline comparisons
- Evaluation
- Documentation
- Final presentation

---

# 📜 License

This project is developed for educational and academic purposes.

A suitable open-source license can be added depending on the intended distribution of the project.

---

# ⭐ Summary

**Intelligent Resume Analysis & Semantic Job Matching System** combines a modern resume-building application with an NLP pipeline capable of understanding resumes and job descriptions.

The central pipeline is:

```text
Resume
   ↓
Parsing
   ↓
Preprocessing
   ↓
Section Detection
   ↓
NER
   ↓
Skill Extraction
   ↓
JD Analysis
   ↓
Semantic Embeddings
   ↓
Similarity
   ↓
Skill Matching
   ↓
Skill Gap Detection
   ↓
Compatibility Score
   ↓
Explainable Recommendations
```

The project focuses on making resume analysis **semantic, explainable, and data-driven**, rather than relying solely on keyword matching.