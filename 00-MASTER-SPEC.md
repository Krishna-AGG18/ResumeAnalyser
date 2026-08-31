# Master Project Specification

## Definition

**Intelligent Resume Analysis & Semantic Job Matching System**: an NLP-first system that parses resumes and job descriptions, extracts structured evidence, compares them through lexical and semantic methods, detects skill gaps, and produces an explainable compatibility report. The Resume Builder is the product/UI layer around this academic core.

## Primary objective

Demonstrate a reproducible NLP pipeline—not an LLM wrapper—for resume intelligence and resume–job matching.

## In scope

- PDF, DOCX, and TXT ingestion.
- Text extraction, cleaning, section detection, linguistic processing, NER, skill/experience/education/keyword extraction.
- Matching of resume evidence to a job description using canonical skills, embeddings, cosine similarity, and component scores.
- Proposed compatibility score, skill gaps, related skills, weak evidence, recommendations, and evaluation metrics.
- Resume Builder views needed to present and improve analyzed content.

## Out of scope unless explicitly approved

- Claiming equivalence to commercial ATS systems.
- Fully autonomous hiring decisions, candidate ranking for employers, or fairness certification.
- A production-scale vector platform; FAISS is the first-version choice and Qdrant is a later option.
- An in-house generative language model. Any optional LLM is limited to rephrasing/generation and is not the matching authority.

## Locked baseline decisions

| Area | Decision |
|---|---|
| UI | Next.js, TypeScript, Tailwind CSS |
| API | Node.js, Express, TypeScript, REST/JSON |
| NLP service | Python, FastAPI |
| Database | MongoDB |
| PDF/DOCX parsing | PyMuPDF / python-docx |
| NLP | spaCy, NLTK, scikit-learn, sentence-transformers |
| Embedding baseline | `all-MiniLM-L6-v2` |
| Vector baseline | FAISS |
| Section baseline | Rules plus TF-IDF + Logistic Regression comparison |
| Skill extraction | Dictionary/taxonomy + PhraseMatcher/custom NER + fuzzy/semantic matching |

## Source-of-truth

This document governs scope and priority. `03-NLP-SPEC.md` governs methodology; `05-API-SPEC.md` governs payloads; `04-DATA-SCHEMA.md` governs persistence. Changes require updating affected cross-references and evaluation evidence.

## Assumptions and open decisions

- **Assumption:** authentication, authorization, cloud storage, queues, deployment topology, and observability are implementation choices, not supplied requirements.
- **Assumption:** initial analysis can be synchronous; introduce jobs/queues only if measured latency requires it.
- **Open decision:** exact taxonomy size, annotation volume, score thresholds, and final model versions must be recorded with experiment metadata.
- **Open decision:** whether recommendations use templates only or an optional LLM; the latter must remain clearly separated.
