# Intelligent Resume Analysis & Semantic Job Matching System

Documentation index for the NLP-first project. Read this file, then `00-MASTER-SPEC.md`, before changing code.

## Reading order

1. `00-MASTER-SPEC.md` — scope, priorities, decisions, and source-of-truth rules.
2. `01-PRD.md` — user/product requirements.
3. `02-ARCHITECTURE.md` — system boundaries and data flow.
4. `03-NLP-SPEC.md` — academic pipeline, models, scoring, and explainability.
5. `04-DATA-SCHEMA.md` and `05-API-SPEC.md` — persistence and service contracts.
6. `06-FRONTEND-SPEC.md` and `07-BACKEND-SPEC.md` — implementation responsibilities.
7. `08-EVALUATION.md`, `09-DATASET-ANNOTATION.md`, and `10-TESTING.md` — evidence and quality.
8. `11-CODING-STANDARDS.md`, `12-AI-AGENT-RULES.md`, and `13-IMPLEMENTATION-PLAN.md` — execution rules.

## Source-of-truth hierarchy

When documents conflict, use this order: approved project decisions in `00-MASTER-SPEC.md`; academic method in `03-NLP-SPEC.md`; API shapes in `05-API-SPEC.md`; storage in `04-DATA-SCHEMA.md`; then implementation guidance. Record unresolved conflicts instead of silently choosing.

## Status

This pack is a baseline specification derived from the supplied architecture/workflow/PRD. Items marked **Assumption** or **Open decision** are not claims about existing implementation.
