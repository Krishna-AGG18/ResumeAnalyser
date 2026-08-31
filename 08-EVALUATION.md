# Evaluation Plan

Evaluation is part of the academic core, not an optional demo step.

## Tasks and metrics

| Task | Labels | Metrics |
|---|---|---|
| NER/skill extraction | entity spans and canonical skills | precision, recall, F1 |
| Section detection | canonical section per span | accuracy, precision, recall, F1 |
| Resume–JD relevance | relevant / partially relevant / irrelevant | accuracy, precision, recall, F1 |
| Semantic similarity | human similarity scores | correlation plus error analysis |
| End-to-end matching | human component judgments | metric comparison and qualitative cases |

Report baselines (rules/TF-IDF/keyword) against the SBERT/hybrid system. Split data before tuning; prevent resume/JD duplicates across train and test. Include per-category and failure-case analysis where sample size permits.

## Reproducibility

Record dataset version, annotation guide version, random seeds, model names/versions, taxonomy version, thresholds, score formula version, and hardware/runtime where relevant.

## Limitations

Small manually annotated datasets may support a college project but do not establish broad real-world validity. State domain, language, sample size, annotator process, and known document-format limitations.
