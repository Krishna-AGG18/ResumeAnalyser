# AI-Agent Working Rules

1. Read `docs/README.md` and `00-MASTER-SPEC.md` before modifying code.
2. Treat the NLP pipeline, matching engine, explainability, and evaluation as primary; treat the Resume Builder as the application layer.
3. Do not invent requirements, integrations, datasets, credentials, model claims, or ATS equivalence.
4. Check source-of-truth documents before changing behavior. If a conflict exists, report it and update the hierarchy only through an explicit decision.
5. Preserve raw text, evidence spans, provenance, and version metadata.
6. Keep scoring in the NLP service; do not replace it with an LLM or duplicate it in the UI/API.
7. Never fabricate resume facts in recommendations or generated bullets; use “if applicable” when evidence is absent.
8. Add or update tests and evaluation notes for extraction, thresholds, formulas, and API changes.
9. Avoid destructive migrations or data deletion without explicit approval and a recovery plan.
10. In every handoff, summarize changed files, assumptions, tests, and unresolved decisions.
