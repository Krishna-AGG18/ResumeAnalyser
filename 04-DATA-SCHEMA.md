# Data and Database Schema

MongoDB is the baseline persistence choice. Collection names and field types below are logical contracts; implementation may add IDs, timestamps, and audit metadata.

## Collections

### users

`_id`, `email` (if authentication is implemented), `createdAt`, `updatedAt`. Authentication is an assumption, not a supplied requirement.

### resumes

`_id`, `userId?`, `sourceType` (`upload|builder`), `fileMetadata?`, `rawText`, `sections[]`, `skills[]`, `experience[]`, `education[]`, `projects[]`, `keywords[]`, `parserVersion`, `nlpVersion`, timestamps.

### job_descriptions

`_id`, `userId?`, `title?`, `rawText`, `skills[]`, `requirements[]`, `responsibilities[]`, `experience?`, `education[]`, `keywords[]`, `nlpVersion`, timestamps.

### analyses

`_id`, `resumeId`, `jobDescriptionId?`, `inputSnapshot`, `scores`, `skills`, `semanticSimilarity`, `keywordCoverage`, `experienceMatch`, `educationMatch`, `missingSkills[]`, `relatedSkills[]`, `weakEvidence[]`, `recommendations[]`, `scoreFormulaVersion`, `nlpVersion`, timestamps.

### skills

`canonicalName`, `category`, `aliases[]`, `relatedSkills[]?`, `taxonomyVersion`, timestamps.

### resume_versions

`_id`, `resumeId`, `content`, `versionNumber`, `changeSummary?`, timestamps.

## Schema rules

Preserve raw text and extracted evidence separately. Never overwrite an original document’s raw text with cleaned text. Store model/configuration versions with results so analyses remain interpretable. Avoid storing sensitive personal data beyond project needs; retention and deletion policy are open decisions.
