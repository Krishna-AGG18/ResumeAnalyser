# NLP Pipeline and Model Specification

## Pipeline

`PDF/DOCX/TXT → extraction → cleaning → section detection → tokenization/segmentation → POS/lemmatization → NER → skill extraction → experience/education/keyword extraction → embeddings → component similarity → skill gaps → scoring → recommendations/report`.

## Components

| Task | Baseline | Output |
|---|---|---|
| Parsing | PyMuPDF, python-docx | raw text, page/file metadata |
| Linguistic processing | spaCy (NLTK may support experiments) | tokens, sentences, lemmas, POS |
| Sections | heading rules; TF-IDF + Logistic Regression comparison | canonical section spans |
| Entities | spaCy NER + custom layer | PERSON, ORG, GPE, DATE, EDUCATION, TECHNOLOGY |
| Skills | taxonomy, PhraseMatcher, custom NER, exact/fuzzy/semantic matching | canonical skill mentions and evidence |
| Keywords | TF-IDF | weighted terms |
| Embeddings | Sentence Transformers, `all-MiniLM-L6-v2` baseline | vectors for components |
| Similarity | cosine similarity | normalized semantic signals |

Canonical sections include CONTACT, SUMMARY, EDUCATION, EXPERIENCE, PROJECTS, SKILLS, CERTIFICATIONS, and ACHIEVEMENTS.

## Skill taxonomy

Start with programming languages, frameworks, databases, cloud, and tools; examples supplied include Python, Java, JavaScript, C++, React, Next.js, Express, Django, MongoDB, PostgreSQL, MySQL, AWS, Azure, GCP, Docker, Git, and Kubernetes. Aliases such as “Postgres” → “PostgreSQL” must resolve to one canonical skill. Taxonomy changes are versioned.

## Matching

Classify each JD skill as matched, missing, or related. Related is not equivalent: Azure may be related to AWS, but must not be reported as AWS experience. Use exact, fuzzy, and semantic evidence with thresholds recorded in configuration.

## Proposed score

```text
0.35 × Skill Match
+ 0.25 × Semantic Similarity
+ 0.15 × Experience Match
+ 0.15 × Keyword Coverage
+ 0.10 × Education Match
```

All components are normalized to 0–1; display score may be 0–100. This is a project proposal, not an industry-standard ATS formula.

## Explainability

Return component values, matched/missing/related skills, weak evidence, extracted evidence spans, and recommendation reasons. Recommendations must distinguish “add if applicable” from “missing evidence.”

## Optional generation

An LLM may rephrase weak bullets only as an optional language-generation layer. It must not alter extracted facts, matching scores, or evaluation labels.
