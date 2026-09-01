# Dataset and Annotation Plan

## Required datasets

1. Resume documents for sections, entities, skills, experience, and education.
2. Job descriptions for required skills, experience, qualifications, and responsibilities.
3. Resume–JD pairs labelled relevant, partially relevant, or irrelevant.

If no suitable labelled corpus is available, create a small, carefully documented manual evaluation set; “few hundred” is a planning reference, not a guaranteed requirement.

## Annotation units

- Section span and canonical label.
- Entity span and entity type.
- Skill span, canonical skill, category, and evidence strength.
- Experience/education facts where explicitly stated.
- JD requirement type: required, preferred, responsibility, qualification.
- Pair relevance label and optional 1–5 similarity score.

## Guidelines

Annotate explicit evidence only. Normalize aliases to taxonomy entries, but retain original text. Mark related skills separately from equivalent skills. Do not infer proficiency, years, or education from vague wording. Record abstentions and disagreements.

## Quality and governance

Use an annotation guide, pilot batch, adjudication process, versioned labels, and agreement measurement where feasible. Remove or mask personal identifiers when lawful and practical. Track provenance and license; do not commit restricted datasets.
