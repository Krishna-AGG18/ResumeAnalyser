# Coding Standards and Conventions

- TypeScript strict mode; explicit request/response types; avoid `any` at boundaries.
- Python type hints, small pure functions for NLP transformations, and deterministic configuration.
- `camelCase` for JSON/TypeScript fields; `snake_case` may be used internally in Python only when consistent with the Python codebase.
- Use canonical names from the taxonomy; preserve source text separately.
- Keep controllers/routes thin and domain logic in services/modules.
- Prefer descriptive names, bounded functions, and comments for methodology—not obvious syntax.
- Log request IDs and stage failures without logging unnecessary resume PII.
- Configuration, thresholds, weights, taxonomy, and model versions must be externalized and versioned.
- Tests accompany behavior changes; notebooks are for exploration, not production logic.
- Update relevant docs when a contract, model, score, taxonomy, or scope decision changes.
