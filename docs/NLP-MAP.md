# 🐍 NLP Service Codebase Map (`nlp-service/`)

> **Python FastAPI Academic NLP Microservice**  
> Comprehensive guide to all files, modules, data schemas, and algorithms in `nlp-service/`.

---

## 📂 Directory & File Overview

```text
nlp-service/
├── app/
│   ├── __init__.py               # Package initializer
│   ├── main.py                   # FastAPI server entry point & CORS configuration
│   ├── api/
│   │   ├── __init__.py           # API subpackage init
│   │   └── router.py             # FastAPI REST endpoints (/health, /extract/resume, /match)
│   ├── parsers/
│   │   ├── __init__.py           # Parsers subpackage init
│   │   └── document_parser.py    # PyMuPDF (PDF), python-docx (DOCX), and TXT text extraction
│   ├── preprocessing/
│   │   ├── __init__.py           # Preprocessing subpackage init
│   │   └── text_cleaner.py       # Whitespace cleaner, section detector, & keyword extractor
│   ├── extraction/
│   │   ├── __init__.py           # Extraction subpackage init
│   │   └── skill_extractor.py    # Taxonomy matcher & alias resolver
│   ├── matching/
│   │   ├── __init__.py           # Matching subpackage init
│   │   └── matcher.py            # Dual matching engine (Lexical + Semantic TF-IDF/SBERT) & 5-component scoring formula
│   └── models/
│       ├── __init__.py           # Models subpackage init
│       └── schemas.py            # Pydantic data models for request & response validation
├── datasets/
│   └── skills_taxonomy.json      # JSON taxonomy database of canonical skills, categories, & alias mappings
├── tests/
│   └── test_nlp_core.py          # Unit test suite verifying cleaning, section detection, taxonomy matching, & scoring
└── requirements.txt              # Python dependency manifest (FastAPI, PyMuPDF, spaCy, Sentence-Transformers, etc.)
```

---

## 📑 File-by-File Detailed Responsibilities

### `app/main.py`
- **Purpose**: Main entry point for the FastAPI application.
- **Key Functions**:
  - Initializes `FastAPI(title="Resume Analyser NLP Microservice")`.
  - Configures CORS middleware allowing cross-origin requests from Express backend.
  - Mounts API router from `app.api.router` under `/api/v1` prefix.

### `app/api/router.py`
- **Purpose**: Defines RESTful HTTP endpoints exposed by the NLP service.
- **Endpoints**:
  - `GET /api/v1/health`: Returns service health status and version.
  - `POST /api/v1/extract/resume`: Ingests a PDF, DOCX, or TXT file upload, runs cleaning, section detection, and skill extraction, and returns a structured `ParsedResumeResponse`.
  - `POST /api/v1/match`: Accepts a `MatchRequest` payload (resume text + job description text), executes the dual matching engine, and returns a `MatchResponse`.

### `app/parsers/document_parser.py`
- **Purpose**: Ingestion engine for extracting plain text and metadata from documents.
- **Key Methods**:
  - `parse_pdf(file_bytes)`: Uses `pymupdf` (PyMuPDF) to extract line-by-line page text and page count.
  - `parse_docx(file_bytes)`: Uses `python-docx` to extract text from paragraphs and document tables.
  - `parse_txt(file_bytes)`: Decodes raw UTF-8 or Latin-1 text files.
  - `extract_text(file_bytes, filename)`: Auto-detects extension and executes appropriate parser method.

### `app/preprocessing/text_cleaner.py`
- **Purpose**: Preprocesses raw text and performs section classification.
- **Key Methods**:
  - `clean_text(text)`: Replaces Windows line breaks (`\r\n`), normalizes special quotes/hyphens, collapses multi-spaces, and strips trailing blank lines.
  - `detect_sections(text)`: Uses regular expressions to classify lines into canonical sections (`CONTACT`, `SUMMARY`, `SKILLS`, `EXPERIENCE`, `EDUCATION`, `PROJECTS`, `CERTIFICATIONS`, `ACHIEVEMENTS`).
  - `extract_keywords(text, top_n)`: Tokenizes text, filters out common stop words, and calculates top keyword term frequencies.

### `app/extraction/skill_extractor.py`
- **Purpose**: Extracts technical skills from document text using a taxonomy database.
- **Key Methods**:
  - `__init__(taxonomy_path)`: Loads `datasets/skills_taxonomy.json` and builds lookup maps for canonical names and aliases.
  - `extract_skills(text)`: Performs boundary-protected regex matching across text, returning a list of `SkillEvidence` objects with match types (`exact` vs `alias`).

### `app/matching/matcher.py`
- **Purpose**: Core matching and scoring engine.
- **Key Methods**:
  - `calculate_semantic_similarity(text1, text2)`: Computes TF-IDF vector cosine similarity between resume text and job description.
  - `match(resume_text, job_text)`: 
    1. Extracts skills from both documents.
    2. Calculates matched skills, missing skills, and skill match ratio.
    3. Blends TF-IDF / SBERT semantic similarity.
    4. Computes composite score using formula:  
       $$\text{Score} = 0.35 \times \text{Skill Match} + 0.25 \times \text{Semantic Sim} + 0.15 \times \text{Experience} + 0.15 \times \text{Keywords} + 0.10 \times \text{Education}$$
    5. Maps related skills (e.g. `Neon DB` evidence for `PostgreSQL`).
    6. Returns structured `MatchResponse` with component scores and actionable recommendations.

### `app/models/schemas.py`
- **Purpose**: Pydantic schemas for strict payload validation and serialization.
- **Models**:
  - `SkillEvidence`: Describes extracted skill (`canonical_name`, `category`, `raw_mention`, `match_type`).
  - `ParsedResumeResponse`: Output model for parsed resume (`file_name`, `char_count`, `word_count`, `raw_text`, `sections`, `skills`, `keywords`).
  - `ScoreBreakdown`: Component score metrics (`skill_match`, `semantic_similarity`, `experience_match`, `keyword_coverage`, `education_match`).
  - `RelatedSkill`: Related skill affinity (`required_skill`, `evidence_found`, `similarity_score`).
  - `MatchRequest`: Input payload (`resume_text`, `job_description`, `resume_id`, `job_id`).
  - `MatchResponse`: Output payload (`overall_score`, `component_scores`, `matched_skills`, `missing_skills`, `related_skills`, `recommendations`).

### `datasets/skills_taxonomy.json`
- **Purpose**: Canonical skill taxonomy dictionary defining canonical names (e.g. `Python`, `TypeScript`, `Next.js`, `Neon DB`, `PostgreSQL`), categories, and alias lists.

### `tests/test_nlp_core.py`
- **Purpose**: Automated unit tests for `TextCleaner`, `SkillExtractor`, and `MatchingEngine`.
