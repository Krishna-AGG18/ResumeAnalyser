# Testing Plan

## Test layers

- Unit: cleaners, section rules, alias normalization, fuzzy matching, cosine similarity, score formula.
- Component: parsers, extractors, FastAPI routes, Express services, persistence adapters.
- Contract: Express↔NLP payloads and frontend API response validation.
- Integration: upload → NLP → MongoDB → analysis retrieval.
- End-to-end: builder/upload → JD → results screen.
- Regression: fixed documents and expected structured outputs, with tolerance for model scores.

## Required assertions

Unsupported files fail clearly; empty text does not crash; score components stay in [0,1]; weighted score follows the formula; related skills are not placed in matched unless configured as equivalent; raw text is preserved; recommendations do not invent facts; model/configuration versions are present.

Maintain representative fixtures for clean PDFs, DOCX, TXT, multi-section resumes, aliases, missing skills, and unreadable files. Add a regression fixture for every discovered parsing or matching defect.
