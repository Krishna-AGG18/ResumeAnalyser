# Product Requirements Document

## Users and problem

The primary user is a resume owner who needs to understand how well a resume expresses evidence relevant to a target job and how to improve it. The system must make NLP outputs understandable rather than returning only one opaque percentage.

## User journeys

1. Create or edit resume content in the Resume Builder.
2. Upload a PDF, DOCX, or TXT resume, or use stored resume content.
3. Submit a job description.
4. View extracted sections, skills, experience, education, and keywords.
5. Run analysis and inspect component scores, matches, gaps, related skills, weak evidence, and recommendations.
6. Revise the resume and rerun analysis.

## Functional requirements

- FR-01: accept supported resume formats and return extracted text plus metadata.
- FR-02: normalize common section headings to canonical sections.
- FR-03: identify entities and technical skills using hybrid extraction.
- FR-04: process job descriptions through equivalent extraction stages.
- FR-05: calculate separate skill, semantic, experience, keyword, and education signals.
- FR-06: calculate the proposed compatibility score using documented weights.
- FR-07: report matched, missing, related, and weak-evidence items with supporting text where available.
- FR-08: persist resumes, job descriptions, and analysis results.
- FR-09: expose results through stable REST/JSON contracts.
- FR-10: show the academic pipeline and limitations in project documentation/demo.

## Non-functional requirements

- Reproducible model/configuration metadata for every analysis.
- Deterministic scoring for identical normalized inputs and model versions.
- Clear validation errors for unsupported or unreadable documents.
- Separation between UI/API orchestration and Python NLP computation.
- No recommendation may invent experience; suggestions must be conditional when evidence is absent.

## Acceptance criteria

An end-to-end demo is acceptable when a supported resume and JD produce persisted structured outputs, component scores, an explainable report, and test/evaluation evidence for extraction, classification, and matching.

## Product language constraint

Use “proposed Resume–Job Compatibility Score,” not “ATS score” or a claim that the result predicts hiring.
