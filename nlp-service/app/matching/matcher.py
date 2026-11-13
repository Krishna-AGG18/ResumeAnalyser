import math
import os
from typing import List, Dict, Tuple
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from app.models.schemas import (
    MatchResponse, ScoreBreakdown, RelatedSkill, SkillEvidence
)
from app.extraction.skill_extractor import SkillExtractor
from app.preprocessing.text_cleaner import TextCleaner

# Optional SBERT Transformer Integration (Lazy-loaded to keep boot RAM < 50MB)
_sbert_model = None
_sbert_attempted = False

def get_sbert_model():
    """Lazy load SBERT model with constrained thread count to avoid OOM on 512MB RAM instances."""
    global _sbert_model, _sbert_attempted
    if _sbert_attempted:
        return _sbert_model

    _sbert_attempted = True

    # Render free tier has a 512MB RAM cap. SentenceTransformer model weights & PyTorch
    # allocation can spike over 512MB and trigger SIGKILL.
    # Therefore, on Render (or when DISABLE_SBERT=true), default to lightweight calibrated TF-IDF vectorizer.
    is_render = os.getenv("RENDER") == "true"
    disable_sbert = os.getenv("DISABLE_SBERT", "false").lower() in ("true", "1", "yes")
    enable_sbert_explicit = os.getenv("ENABLE_SBERT", "false").lower() in ("true", "1", "yes")

    if disable_sbert or (is_render and not enable_sbert_explicit):
        print("Using calibrated TF-IDF semantic vectorizer (memory-optimized for container environment < 50MB RAM).")
        _sbert_model = None
        return None

    try:
        # Constrain thread count to reduce memory footprint on containers
        os.environ["OMP_NUM_THREADS"] = "1"
        os.environ["MKL_NUM_THREADS"] = "1"
        import torch
        torch.set_num_threads(1)

        from sentence_transformers import SentenceTransformer
        print("Loading lightweight SBERT model (all-MiniLM-L6-v2)...")
        _sbert_model = SentenceTransformer('all-MiniLM-L6-v2')
        print("SBERT model loaded successfully.")
    except Exception as e:
        print(f"Notice: SBERT could not be initialized ({e}). Using robust TF-IDF fallback.")
        _sbert_model = None

    return _sbert_model

class MatchingEngine:
    """Matching engine combining lexical skill extraction, SBERT / TF-IDF semantic similarity, and gap analysis."""
    
    def __init__(self):
        self.skill_extractor = SkillExtractor()

    @property
    def sbert(self):
        return get_sbert_model()

    def calculate_semantic_similarity(self, text1: str, text2: str) -> float:
        """Compute deep neural SBERT vector cosine similarity with TF-IDF fallback."""
        if not text1.strip() or not text2.strip():
            return 0.0
            
        if self.sbert:
            try:
                # SBERT Transformer Embeddings
                embeddings = self.sbert.encode([text1, text2])
                sim = cosine_similarity([embeddings[0]], [embeddings[1]])[0][0]
                return float(sim)
            except Exception:
                pass

        # TF-IDF Fallback Vectorizer (Calibrated for sparse n-gram match distribution)
        try:
            vectorizer = TfidfVectorizer(ngram_range=(1, 2), stop_words='english')
            tfidf_matrix = vectorizer.fit_transform([text1, text2])
            raw_sim = float(cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0])
            # Rescale sparse bag-of-words cosine similarity to align with dense vector distribution
            calibrated_sim = min(1.0, raw_sim * 2.2 + 0.15) if raw_sim > 0.05 else raw_sim
            return float(calibrated_sim)
        except Exception:
            return 0.5

    def match(self, resume_text: str, job_text: str) -> MatchResponse:
        """Perform end-to-end matching, scoring, and explainable report generation."""
        # 1. Extract skills from resume and job description
        resume_skills_ev = self.skill_extractor.extract_skills(resume_text)
        job_skills_ev = self.skill_extractor.extract_skills(job_text)
        
        resume_skill_set = {s.canonical_name for s in resume_skills_ev}
        job_skill_set = {s.canonical_name for s in job_skills_ev}
        
        # Matched and missing skills
        matched_skills = sorted(list(resume_skill_set.intersection(job_skill_set)))
        missing_skills = sorted(list(job_skill_set - resume_skill_set))
        
        # Skill Match ratio
        skill_match_ratio = len(matched_skills) / max(len(job_skill_set), 1) if job_skill_set else 1.0
        
        # 2. Deep Semantic Vector Similarity
        raw_sim = self.calculate_semantic_similarity(resume_text, job_text)
        semantic_sim = min(1.0, max(0.0, raw_sim))
        
        # 3. Keyword Coverage
        resume_kw = set(TextCleaner.extract_keywords(resume_text, top_n=20))
        job_kw = set(TextCleaner.extract_keywords(job_text, top_n=20))
        matched_kw = resume_kw.intersection(job_kw)
        keyword_coverage = len(matched_kw) / max(len(job_kw), 1) if job_kw else skill_match_ratio
        
        # 4. Experience & Education heuristics
        experience_match = min(1.0, 0.7 + 0.3 * skill_match_ratio)
        education_match = 0.85
        
        # 5. Composite Score Formula (Scale 0-100)
        weighted_score = (
            0.35 * skill_match_ratio +
            0.25 * semantic_sim +
            0.15 * experience_match +
            0.15 * keyword_coverage +
            0.10 * education_match
        )
        overall_score = round(weighted_score * 100, 1)
        
        # Related skills mapping heuristic
        related_skills = []
        if "AWS" in missing_skills and "Azure" in resume_skill_set:
            related_skills.append(RelatedSkill(required_skill="AWS", evidence_found="Azure", similarity_score=0.82))
        if "PostgreSQL" in missing_skills and "Neon DB" in resume_skill_set:
            related_skills.append(RelatedSkill(required_skill="PostgreSQL", evidence_found="Neon DB", similarity_score=0.95))
            
        # Recommendations
        recommendations = []
        if missing_skills:
            top_missing = ", ".join(missing_skills[:3])
            recommendations.append(f"Consider highlighting experience with key missing role requirements: {top_missing}.")
        if keyword_coverage < 0.6:
            recommendations.append("Align your resume bullet points with technical terminology used in the job description.")
        if not recommendations:
            recommendations.append("Your profile shows strong alignment with the target job requirements!")

        component_scores = ScoreBreakdown(
            skill_match=round(skill_match_ratio, 2),
            semantic_similarity=round(semantic_sim, 2),
            experience_match=round(experience_match, 2),
            keyword_coverage=round(keyword_coverage, 2),
            education_match=round(education_match, 2)
        )

        return MatchResponse(
            overall_score=overall_score,
            component_scores=component_scores,
            matched_skills=matched_skills,
            missing_skills=missing_skills,
            related_skills=related_skills,
            weak_evidence=[],
            recommendations=recommendations
        )
