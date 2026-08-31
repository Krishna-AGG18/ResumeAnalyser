# System Architecture

```text
Next.js UI
   │ REST/JSON
   ▼
Node.js + Express API ─── MongoDB
   │             └────── File storage (implementation choice)
   ▼
Python + FastAPI NLP service
   ├─ parsing and preprocessing
   ├─ section/entity/skill/experience/education extraction
   ├─ embeddings and similarity
   ├─ matching, gap analysis, scoring
   └─ explainable result
```

## Boundaries

- **Frontend:** interaction, editing, upload, visualization, validation presentation.
- **Express:** API boundary, persistence orchestration, request validation, NLP-service client.
- **NLP service:** all academic NLP computations and model/configuration reporting.
- **MongoDB:** users (if implemented), resumes, job descriptions, analyses, skills, and resume versions.
- **File storage:** original documents only if the implementation chooses to retain them; retention/security are open decisions.

## Flow

Upload → extract text → clean → detect sections → linguistic processing → NER and hybrid skill extraction → structured resume/JD representations → embeddings → component matching → gap analysis → proposed score → explainable JSON → persistence → UI.

## Repository shape

```text
frontend/   backend/   nlp-service/
docs/       datasets/  notebooks/
```

The Python service may contain `parsers/`, `preprocessing/`, `extraction/`, `models/`, `matching/`, and `utils/`. The exact folder layout is guidance until code exists.
