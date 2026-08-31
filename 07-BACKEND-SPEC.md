# Backend Specification

## Responsibilities

Node/Express owns REST routing, validation, persistence, file-upload coordination, error mapping, and calls to FastAPI. Python owns parsing and NLP decisions. Controllers remain thin; services contain orchestration; models describe persistence.

## Suggested structure

```text
backend/src/{controllers,routes,models,services,middleware,app.ts}
```

Controllers: auth (if later approved), resume, job, analysis. Services: resume, analysis, nlp. Middleware: auth (if approved), upload, validation, error handling.

## Rules

- Validate file type/size and request shape at the boundary.
- Never duplicate NLP scoring logic in TypeScript.
- Propagate model/version metadata and request IDs.
- Map Python failures to stable API errors without exposing stack traces.
- Persist the exact analysis input snapshot and formula version.
- Keep secrets and service URLs in environment configuration, never source code.

## FastAPI boundary

Expose a small internal API for document extraction/analysis and matching. Exact route names are an implementation decision; the externally documented Express routes in `05-API-SPEC.md` are stable.
