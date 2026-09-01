# API Contracts

REST/JSON contracts between the UI and Express are authoritative here. Express-to-NLP payloads should reuse the same normalized document shape where possible.

## Endpoints

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/resumes/upload` | ingest supported file and analyze/extract |
| POST | `/api/resumes` | create builder resume |
| GET | `/api/resumes/:resumeId` | retrieve resume and extraction |
| POST | `/api/jobs` | create/store job description |
| GET | `/api/jobs/:jobId` | retrieve job description |
| POST | `/api/analyze/match` | match `{ resumeId, jobDescriptionId? , jobDescription? }` |
| GET | `/api/analyses/:analysisId` | retrieve explainable analysis |

Exact auth, pagination, and asynchronous job endpoints are open decisions.

## Common response

```json
{ "data": {}, "error": null, "meta": { "requestId": "..." } }
```

Errors use `{ "data": null, "error": { "code": "VALIDATION_ERROR", "message": "...", "details": [] }, "meta": {} }`.

## Match request

```json
{ "resumeId": "...", "jobDescriptionId": "...", "jobDescription": "..." }
```

At least one JD source is required. Do not accept both as authoritative without a documented precedence rule.

## Analysis response

```json
{
  "score": 82,
  "scores": { "skillMatch": 0.88, "semanticSimilarity": 0.86, "experienceMatch": 0.81, "keywordCoverage": 0.79, "educationMatch": 0.8 },
  "skills": { "matched": ["Python"], "missing": ["Docker"], "related": [{"required":"AWS","evidence":"Azure"}] },
  "weakEvidence": [], "recommendations": [], "versions": { "nlp":"...", "formula":"..." }
}
```

The NLP service contract must return structured JSON, never UI-formatted prose as the only result.
