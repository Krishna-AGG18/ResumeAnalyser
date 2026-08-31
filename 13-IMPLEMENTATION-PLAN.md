# Milestones and Implementation Plan

## Phase 0 — decisions and evidence

Finalize taxonomy format, supported limits, dataset provenance, annotation guide, score thresholds, and model/version recording. Deliver fixtures and a baseline evaluation protocol.

## Phase 1 — NLP foundations

Implement PDF/DOCX/TXT parsing, cleaning, section rules, spaCy processing, and structured document output. Add unit tests and parser fixtures.

## Phase 2 — extraction

Implement taxonomy, alias normalization, PhraseMatcher/custom skill layer, NER integration, experience/education extraction, and TF-IDF keyword extraction. Annotate and evaluate.

## Phase 3 — matching core

Implement SBERT embeddings, FAISS baseline where useful, cosine similarity, component scores, skill gap categories, formula versioning, and explainable JSON. Compare against lexical baselines.

## Phase 4 — service boundaries

Wrap NLP functions in FastAPI; implement Express orchestration, persistence, stable contracts, and integration tests.

## Phase 5 — product layer

Build Resume Builder, upload/JD flows, result views, score cards, skill gaps, evidence, and error/loading states.

## Phase 6 — validation and presentation

Run evaluation, regression suite, end-to-end demo, limitation analysis, and documentation review. Optional LLM rephrasing is deferred until the core is measured and clearly isolated.

## Definition of done

Every phase has executable tests or evaluation evidence, versioned configuration, updated documentation, and no unsupported product claim.
