from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class SkillEvidence(BaseModel):
    canonical_name: str = Field(..., description="Canonical skill name from taxonomy")
    category: str = Field(..., description="Category (Languages, Frameworks, Databases, etc.)")
    raw_mention: str = Field(..., description="Exact string found in document")
    match_type: str = Field(..., description="exact | alias | fuzzy | semantic")

class ExtractedSection(BaseModel):
    name: str = Field(..., description="Canonical section name (CONTACT, SUMMARY, SKILLS, EXPERIENCE, EDUCATION, PROJECTS, CERTIFICATIONS)")
    content: str = Field(..., description="Extracted section text")

class ParsedResumeResponse(BaseModel):
    file_name: str
    file_type: str
    char_count: int
    word_count: int
    raw_text: str
    sections: Dict[str, str] = Field(default_factory=dict)
    skills: List[SkillEvidence] = Field(default_factory=list)
    keywords: List[str] = Field(default_factory=list)

class ParsedJobResponse(BaseModel):
    title: Optional[str] = None
    raw_text: str
    required_skills: List[SkillEvidence] = Field(default_factory=list)
    keywords: List[str] = Field(default_factory=list)

class ScoreBreakdown(BaseModel):
    skill_match: float = Field(..., ge=0.0, le=1.0)
    semantic_similarity: float = Field(..., ge=0.0, le=1.0)
    experience_match: float = Field(..., ge=0.0, le=1.0)
    keyword_coverage: float = Field(..., ge=0.0, le=1.0)
    education_match: float = Field(..., ge=0.0, le=1.0)

class RelatedSkill(BaseModel):
    required_skill: str
    evidence_found: str
    similarity_score: float

class MatchRequest(BaseModel):
    resume_text: str
    job_description: str
    resume_id: Optional[str] = None
    job_id: Optional[str] = None

class MatchResponse(BaseModel):
    overall_score: float = Field(..., ge=0.0, le=100.0)
    component_scores: ScoreBreakdown
    matched_skills: List[str] = Field(default_factory=list)
    missing_skills: List[str] = Field(default_factory=list)
    related_skills: List[RelatedSkill] = Field(default_factory=list)
    weak_evidence: List[str] = Field(default_factory=list)
    recommendations: List[str] = Field(default_factory=list)
    nlp_version: str = "1.0.0"
    formula_version: str = "v1.0"
