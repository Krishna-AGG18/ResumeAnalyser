# Complete Build Guide

## Intelligent Resume Analysis & Semantic Job Matching System

This guide is the single practical sequence for building the project from the beginning. It is written for a developer who is new to NLP.

The central rule is:

> Build the NLP academic core first, prove that it works, then wrap it in the backend and Resume Builder UI.

The Resume Builder is the product layer. The NLP pipeline, matching engine, explainability, dataset, and evaluation are the project’s academic core.

---

## 1. What you are building

The system accepts a resume and a job description, extracts meaningful information from both, compares them, identifies gaps, and explains the result.

```text
Resume PDF/DOCX/TXT + Job Description
                  ↓
             Text extraction
                  ↓
              Text cleaning
                  ↓
            Section detection
                  ↓
       NLP processing and extraction
                  ↓
       Skills, entities, education, experience
                  ↓
        Keywords and sentence embeddings
                  ↓
       Skill matching and semantic matching
                  ↓
           Gap analysis and scoring
                  ↓
             Explainable report
                  ↓
          Express API and web interface
```

The output is a proposed **Resume–Job Compatibility Score**, not an official ATS score and not a hiring decision.

This project has two connected flows:

1. **Product flow:** the user creates or uploads a resume, edits it in the Resume Builder, provides a job description, runs analysis, reviews the report, and revises the resume.
2. **NLP flow:** the system extracts and normalizes text, identifies information, compares resume evidence with job requirements, calculates scores, and explains the result.

The product flow is the complete application. The NLP flow is the academic engine inside that application.

### Complete user journey

```text
Open application
      ↓
Create resume or upload existing resume
      ↓
Parse uploaded document, if applicable
      ↓
Review and edit resume in Resume Builder
      ↓
Save resume and create a version
      ↓
Add or select a job description
      ↓
Analyze resume against job description
      ↓
View extraction and explainable analysis report
      ↓
Review matches, gaps, related skills, and weak evidence
      ↓
Improve resume content where appropriate
      ↓
Save a new resume version
      ↓
Run analysis again and compare the updated result
```

The final step is a repeatable improvement loop, not a one-time parser demo.

---

## 2. Final architecture

```text
Next.js + TypeScript + Tailwind CSS
                 │ REST/JSON
                 ▼
Node.js + Express + TypeScript
        │                    │
        ▼                    ▼
    MongoDB          Python FastAPI NLP service
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
          Parsing       Extraction       Matching
              │              │              │
              ▼              ▼              ▼
          PyMuPDF       spaCy/rules       SBERT
          python-docx   skill taxonomy    cosine similarity
```

### Responsibilities

| Layer | Responsibility |
|---|---|
| Frontend | Upload, editing, forms, loading/error states, result visualization |
| Express backend | REST API, validation, persistence, orchestration |
| FastAPI NLP service | Parsing, preprocessing, extraction, embeddings, matching, scoring |
| MongoDB | Resumes, job descriptions, analyses, skills, resume versions |

Do not put NLP scoring in the frontend. Do not replace the NLP pipeline with an LLM prompt.

### End-to-end application flow

```text
1. User opens the frontend
2. User creates a resume or uploads a document
3. Frontend sends content/file to Express
4. Express validates the request and invokes FastAPI when analysis is needed
5. FastAPI parses and structures the resume
6. Express stores the resume and its structured extraction in MongoDB
7. User edits the resume in the Builder
8. Express stores the edited content as a resume version
9. User enters or selects a job description
10. Express stores the job description
11. User starts an analysis
12. Express sends the resume snapshot and JD to FastAPI
13. FastAPI extracts, matches, scores, and explains
14. Express stores the analysis linked to the resume/JD versions
15. Frontend retrieves and displays the report
16. User revises the resume and repeats the analysis
```

The exact authentication, authorization, file-retention, deployment, and background-job mechanisms are not defined by the supplied architecture. Treat them as later decisions rather than silently adding them to the core flow.

---

## 3. Recommended repository structure

```text
ResumeAnalyser/
├── docs/
│   ├── COMPLETE-BUILD-GUIDE.md
│   └── ...project specifications...
├── nlp-service/
│   ├── app/
│   │   ├── main.py
│   │   ├── api/
│   │   ├── parsers/
│   │   ├── preprocessing/
│   │   ├── extraction/
│   │   ├── models/
│   │   ├── matching/
│   │   └── utils/
│   ├── datasets/
│   ├── tests/
│   ├── notebooks/
│   └── requirements.txt
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── services/
│   │   ├── middleware/
│   │   └── app.ts
│   └── package.json
└── frontend/
    ├── app/
    ├── components/
    ├── services/
    ├── types/
    └── package.json
```

The directory names are a recommended organization. Keep the boundaries even if you choose a different exact layout.

---

## 4. Product modules and their complete responsibilities

### Resume Builder

The Builder is responsible for creating and editing user content, including personal information, summary, education, experience, projects, skills, certifications, and achievements. These categories come from the supplied architecture.

It should support:

- structured editing
- preview of the resume
- saving resume content
- creating a new version after meaningful edits
- sending the current version for analysis

It must not silently add unsupported skills, achievements, metrics, or experience.

### Resume Analyzer

The Analyzer accepts a file or stored resume, runs the NLP pipeline, and exposes the structured extraction so the user can inspect what the system understood.

### Job Description Analyzer

The JD Analyzer accepts job-description text, extracts requirements and skills, and prepares the JD for comparison.

### NLP Matching Engine

The Matching Engine compares a specific resume version with a specific job description. It owns the academic scoring and gap analysis.

### Explainable Report

The Report combines the matching engine’s structured output into understandable sections: score components, strong matches, missing skills, related skills, weak evidence, and recommendations.

### Persistence layer

MongoDB stores resumes, job descriptions, analyses, skills, and resume versions. Every analysis should refer to the input snapshot or versions used to create it.

### Optional capabilities

Authentication, user accounts, cloud file storage, resume export, notifications, queues, and LLM-assisted rewriting are not required for the first academic version. Add them only after the core flow is working and document each decision.

---

## 5. Before writing application code

### 4.1 Install and understand the tools

You need basic familiarity with:

- Python and virtual environments
- TypeScript and REST APIs
- FastAPI and Express
- MongoDB basics
- Git
- JSON

For NLP, learn each concept immediately before implementing it:

1. Text preprocessing
2. Tokenization
3. Stop-word handling
4. Lemmatization
5. Part-of-speech tagging
6. Named Entity Recognition
7. TF-IDF
8. Text classification
9. Embeddings
10. Cosine similarity
11. Precision, recall, and F1-score

You do not need to study all of NLP first.

### 4.2 Create a small dataset

Start with:

- 5–10 sample resumes
- 5–10 job descriptions
- A small list of expected skills and sections
- A few resume–job-description relevance labels

Use documents you are allowed to use. Do not commit private or restricted resumes to a public repository.

### 4.3 Define the canonical output

All later components should work toward a stable normalized document shape:

```json
{
  "raw_text": "original extracted text",
  "metadata": {
    "file_type": "pdf",
    "pages": 2
  },
  "sections": {},
  "skills": [],
  "experience": [],
  "education": [],
  "projects": [],
  "keywords": [],
  "entities": [],
  "versions": {
    "parser": "...",
    "nlp": "...",
    "taxonomy": "..."
  }
}
```

Preserve `raw_text`. Cleaned text and extracted data must not overwrite it.

---

## 6. Build Phase 1: Python project and document parsing

Create the Python environment and install the baseline libraries:

```text
fastapi
uvicorn
spacy
nltk
scikit-learn
sentence-transformers
PyMuPDF
python-docx
pandas
numpy
faiss-cpu
pytest
```

The exact versions must be recorded in `requirements.txt` after installation.

### 5.1 Implement PDF parsing first

Input:

```text
resume.pdf
```

Output:

```json
{
  "raw_text": "...",
  "metadata": {
    "file_type": "pdf",
    "pages": 2
  }
}
```

Test several layouts, including multi-page documents and documents with unusual spacing.

### 5.2 Add DOCX and TXT

Only continue after PDF parsing works. Then add:

- DOCX extraction with `python-docx`
- TXT reading with explicit encoding handling
- File type and unreadable-file errors

### Completion checkpoint

You can submit a document and receive reliable text plus metadata. No skill matching is needed yet.

---

## 7. Build Phase 2: preprocessing

Use spaCy for:

- Tokenization
- Sentence segmentation
- Lemmatization
- Part-of-speech tagging

Example:

```text
Developed REST APIs using Node.js.
```

The pipeline should be able to identify words, sentences, lemmas, and grammatical categories while preserving the original sentence for evidence display.

Do not remove every punctuation mark or every stop word blindly. Keep the original text for matching and explanations; use cleaned text for selected statistical operations.

### Completion checkpoint

You can inspect a document and explain what preprocessing did to it.

---

## 8. Build Phase 3: section detection

Map variations to canonical headings:

```text
Education
Academic Background
Educational Qualifications
```

become:

```text
EDUCATION
```

Use a hybrid approach:

1. Heading rules and aliases for the initial version.
2. TF-IDF + Logistic Regression as a supervised comparison.

Canonical sections:

```text
CONTACT
SUMMARY
EDUCATION
EXPERIENCE
PROJECTS
SKILLS
CERTIFICATIONS
ACHIEVEMENTS
```

### Completion checkpoint

Your parser returns section spans and does not lose text between headings.

---

## 9. Build Phase 4: entity and skill extraction

### 8.1 Generic entities

Use spaCy NER for entities such as:

```text
PERSON, ORG, GPE, DATE
```

Generic NER will not reliably identify technical skills.

### 8.2 Technical skills

Create a versioned taxonomy:

```text
programming_languages: Python, Java, JavaScript, C++
frameworks: React, Next.js, Express, Django
databases: MongoDB, PostgreSQL, MySQL
cloud: AWS, Azure, GCP
tools: Docker, Git, Kubernetes
```

Implement skill extraction in this order:

```text
Exact match
      ↓
Alias/canonical match
      ↓
PhraseMatcher
      ↓
Fuzzy match
      ↓
Semantic relatedness
```

Examples:

```text
Postgres → PostgreSQL
ReactJS → React
Node → Node.js
```

Store both the canonical skill and the source evidence:

```json
{
  "canonical_name": "PostgreSQL",
  "category": "database",
  "source_text": "Postgres",
  "confidence": 1.0,
  "evidence": "Used Postgres for application data"
}
```

### 8.3 Experience and education

Extract only explicit information. Do not infer years of experience, proficiency, or degrees from vague text.

### Completion checkpoint

For a sample resume, you can show sections, skills, entities, education, experience, and evidence spans.

---

## 10. Build Phase 5: job-description processing

Run the job description through equivalent stages:

```text
JD text
  ↓
Cleaning
  ↓
Section/requirement detection
  ↓
Skill extraction
  ↓
Experience extraction
  ↓
Education extraction
  ↓
Keyword extraction
```

Represent requirements separately from responsibilities:

```json
{
  "skills": ["Python", "FastAPI", "PostgreSQL", "Docker"],
  "requirements": [],
  "responsibilities": [],
  "experience": 2,
  "education": [],
  "keywords": []
}
```

The resume contains candidate evidence. The JD contains role requirements. Keep these meanings separate.

---

## 11. Build Phase 6: matching without embeddings

Start with a transparent keyword/skill baseline:

```text
JD skills - resume skills = missing skills
```

Produce three groups:

- **Matched:** equivalent canonical skills with evidence.
- **Missing:** required skills without sufficient evidence.
- **Related:** similar but non-equivalent skills.

Example:

```text
JD: Docker-based deployment
Resume: Docker deployment
Result: matched

JD: AWS
Resume: Azure
Result: related, not matched
```

This baseline is important because it gives you something to compare against later.

### Completion checkpoint

One resume and one JD produce correct matched, missing, and related skill groups.

---

## 12. Build Phase 7: semantic similarity

Use Sentence Transformers with the baseline model:

```text
all-MiniLM-L6-v2
```

Create embeddings for meaningful components, such as:

```text
resume experience ↔ JD responsibilities
resume projects ↔ JD responsibilities
resume skills ↔ JD requirements
```

Use cosine similarity. Keep the values normalized between 0 and 1.

Do not compare only one embedding for the entire resume and one for the entire JD. Component-level similarity is easier to explain and evaluate.

FAISS may be used for the first-version vector index if storing/searching vectors becomes useful. Qdrant is a later production-like option, not a starting requirement.

---

## 13. Build Phase 8: scoring and gap analysis

Calculate these component scores:

```text
Skill Match
Semantic Similarity
Experience Match
Keyword Coverage
Education Match
```

Use the proposed formula:

```text
Final Score =
0.35 × Skill Match
+ 0.25 × Semantic Similarity
+ 0.15 × Experience Match
+ 0.15 × Keyword Coverage
+ 0.10 × Education Match
```

Store the formula version and all component values. Display the final result as 0–100 only for readability.

### Gap analysis

For each JD requirement, return:

- matched skill or evidence
- missing skill
- related skill
- weak evidence
- recommendation reason

Never say a candidate has a missing skill if the system only failed to recognize an ambiguous phrase; label uncertainty appropriately.

---

## 14. Build Phase 9: explainable result

The NLP service should return structured output similar to:

```json
{
  "score": 82,
  "scores": {
    "skill_match": 0.88,
    "semantic_similarity": 0.86,
    "experience_match": 0.81,
    "keyword_coverage": 0.79,
    "education_match": 0.80
  },
  "skills": {
    "matched": ["Python", "MongoDB", "REST API"],
    "missing": ["Docker"],
    "related": [
      { "required": "AWS", "evidence": "Azure" }
    ]
  },
  "weak_evidence": ["System Design"],
  "recommendations": [
    "Mention REST API implementation details if applicable",
    "Add Docker experience if applicable",
    "Quantify project impact if measurable"
  ],
  "versions": {
    "nlp": "...",
    "taxonomy": "...",
    "score_formula": "v1"
  }
}
```

The explanation is part of the academic contribution. A score without evidence is insufficient.

---

## 15. Build Phase 10: evaluate the NLP core

Create a labelled evaluation set before claiming that the system works.

### Skill extraction and NER

Measure:

```text
Precision
Recall
F1-score
```

### Section classification

Measure:

```text
Accuracy
Precision
Recall
F1-score
```

### Resume–JD matching

Label pairs as:

```text
Relevant
Partially relevant
Irrelevant
```

Measure the same classification metrics. Compare the keyword-only baseline with the hybrid semantic system.

Record:

- dataset version
- annotation guide
- model versions
- taxonomy version
- thresholds
- formula version
- random seed
- known limitations

Do not place duplicate or near-duplicate documents across training and test data.

---

## 16. Build Phase 11: expose the NLP service with FastAPI

Only after the core works as Python functions should you expose it through FastAPI.

Suggested internal operations:

```text
analyze document
analyze resume
analyze job description
match resume and job description
```

The service must return structured JSON and meaningful validation errors. It must include model and configuration versions in analysis results.

Keep the NLP service independently runnable and testable without the frontend or MongoDB.

---

## 17. Build Phase 12: create the Express backend

Node/Express owns the public application API.

Suggested routes:

```text
POST /api/resumes/upload
POST /api/resumes
GET  /api/resumes/:resumeId
POST /api/jobs
GET  /api/jobs/:jobId
POST /api/analyze/match
GET  /api/analyses/:analysisId
```

### Match request

```json
{
  "resumeId": "...",
  "jobDescriptionId": "..."
}
```

Alternatively, a raw `jobDescription` may be accepted during early development. Do not silently accept both sources without defining which one wins.

### Backend flow

```text
Request validation
        ↓
Express controller
        ↓
Analysis service
        ↓
FastAPI NLP service
        ↓
Persist analysis in MongoDB
        ↓
Return structured JSON
```

Do not duplicate scoring logic in Express.

---

## 18. Build Phase 13: define MongoDB collections

Start with these collections:

```text
users
resumes
job_descriptions
analyses
skills
resume_versions
```

An analysis should retain:

- resume ID
- job description ID or input snapshot
- component scores
- matched/missing/related skills
- evidence and recommendations
- score formula version
- NLP/model version
- timestamps

Authentication, cloud file storage, deletion policy, queues, and user roles are open implementation decisions. Do not build them before the core flow works.

---

## 19. Build Phase 14: build the frontend

Use Next.js, TypeScript, and Tailwind CSS.

Build screens in this order:

1. Resume upload
2. Job-description input
3. Analyze button and loading state
4. Overall score
5. Component score cards
6. Matched skills
7. Missing skills
8. Related skills
9. Weak evidence
10. Recommendations
11. Resume Builder/editor

Suggested components:

```text
FileUploader
ResumeEditor
ResumePreview
ScoreCard
SkillMatch
SkillGap
AnalysisChart
```

The UI must handle:

- empty state
- loading state
- unsupported file
- unreadable document
- NLP service failure
- incomplete extraction
- successful analysis

The UI visualizes results; it does not decide the score.

---

## 20. Build Phase 15: complete the Resume Builder loop

After the basic frontend can display analysis results, implement the complete product loop:

1. Load a saved resume into the Builder.
2. Edit structured sections and resume text.
3. Show a live or explicitly refreshed preview.
4. Save the edited content as a new resume version.
5. Select a job description.
6. Analyze the selected resume version against that JD.
7. Display the new analysis with its input version and timestamp.
8. Let the user return to the Builder and repeat.

Do not overwrite previous versions unless the storage design explicitly chooses that behavior. Version history is required by the supplied architecture as a logical data area, while the exact UI for browsing versions remains an implementation decision.

### Product-level acceptance test

An end-to-end product test should demonstrate:

```text
Create/upload resume
  → edit resume
  → save version
  → add JD
  → analyze
  → inspect report
  → edit based on evidence
  → save another version
  → analyze again
```

This verifies that the Resume Builder is genuinely connected to the NLP core.

---

## 21. Optional resume improvement engine

Add this only after matching and evaluation are stable.

Detect weak bullets such as:

```text
Worked on a website.
```

Possible issues:

- weak action verb
- no technology
- no measurable impact

An optional LLM may rephrase the sentence, but it must not invent technologies, numbers, responsibilities, or achievements.

Use language such as:

```text
Add Docker experience if applicable.
```

not:

```text
You have Docker experience.
```

Clearly explain in the academic presentation that the NLP system performs analysis and matching, while an optional LLM only assists with language generation.

---

## 22. Testing strategy

### Unit tests

Test:

- text cleaning
- section aliases
- skill aliases
- fuzzy matching
- score calculation
- cosine similarity

### Component tests

Test:

- PDF/DOCX/TXT parsers
- extractors
- FastAPI routes
- Express services
- MongoDB adapters

### Contract tests

Verify that:

- Express sends valid NLP requests
- NLP returns the documented response
- frontend types match API responses

### Integration test

Test the complete sequence:

```text
upload → parse → extract → match → persist → retrieve
```

### Regression tests

Keep fixed documents and expected structured outputs. For model-based scores, use reasonable numeric tolerances rather than exact floating-point equality.

---

## 23. Milestones

### Milestone 1: parsing demo

Input one PDF and return extracted text.

### Milestone 2: structured resume

Return sections, skills, entities, education, experience, and evidence.

### Milestone 3: JD analysis

Return required skills, requirements, responsibilities, and keywords.

### Milestone 4: basic matching

Return matched, missing, and related skills.

### Milestone 5: semantic matching

Add embeddings and component-level similarity.

### Milestone 6: explainable score

Add weighted scoring, gaps, evidence, and recommendations.

### Milestone 7: measured NLP system

Add annotated data, baselines, metrics, and error analysis.

### Milestone 8: service integration

Add FastAPI, Express, and MongoDB.

### Milestone 9: product interface

Add the frontend and Resume Builder.

### Milestone 10: final validation

Run tests, evaluation, demo, documentation review, and limitation analysis.

---

## 24. What to build first this week

### Day 1

- Create the Python NLP service.
- Add one sample resume and one sample JD.
- Implement PDF text extraction.

### Day 2

- Add cleaning, tokenization, lemmatization, and section rules.
- Print the structured result.

### Day 3

- Create the initial skill taxonomy.
- Implement exact and alias skill matching.

### Day 4

- Process the JD.
- Implement matched, missing, and related skills.

### Day 5

- Add tests for parsing, sections, aliases, and matching.
- Document failures and improve the taxonomy.

At the end of the first week, you should have a command-line or simple API demo that proves:

```text
resume + JD → extracted skills → matched/missing skills
```

That is the correct starting point.

---

## 25. Rules for future development

- Do not start with the dashboard.
- Do not use an LLM as the matching engine.
- Do not claim commercial ATS equivalence.
- Do not add complex models before measuring the baseline.
- Do not train models before defining labels and evaluation data.
- Do not hide the evidence behind one score.
- Do not fabricate resume facts in recommendations.
- Do not change the score formula without versioning and re-evaluation.
- Do not let the frontend or Express backend become a second NLP implementation.
- Update this guide and the detailed specifications when a project decision changes.

## Definition of a complete first version

The first complete version is finished when a user can upload or create a resume, provide a job description, receive structured NLP extraction, view a proposed compatibility score with component explanations, inspect skill gaps and evidence, and reproduce the result through tests and documented evaluation.
