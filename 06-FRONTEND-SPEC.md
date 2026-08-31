# Frontend Specification

## Stack and areas

Next.js + TypeScript + Tailwind CSS. Suggested areas: dashboard, builder, analyzer, jobs, results. Suggested components: ResumeEditor, ResumePreview, FileUploader, ScoreCard, SkillMatch, SkillGap, and AnalysisChart.

## Required behaviors

- Provide clear upload and job-description entry states.
- Show parsing/extraction errors without losing builder content.
- Present component scores separately from the proposed overall score.
- Show matched, missing, related, and weak-evidence groups with evidence and caveats.
- Make recommendations actionable but conditional where facts are missing.
- Keep the UI language consistent with the academic limitations in `00-MASTER-SPEC.md`.

## State and integration

Use typed API clients in `services/api.ts`, `resume.ts`, and `analysis.ts` (or equivalent). Treat API responses as untrusted input and validate them before rendering. Loading, empty, validation, unsupported-file, NLP-failure, and success states are required.

## Product boundary

The builder edits user content; it must not silently mutate NLP results or claim that a generated bullet is factual. Visualization is presentation; scoring remains owned by the NLP service.
