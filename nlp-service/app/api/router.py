from fastapi import APIRouter, UploadFile, File, HTTPException, Form
from typing import Optional
from app.parsers.document_parser import DocumentParser
from app.preprocessing.text_cleaner import TextCleaner
from app.extraction.skill_extractor import SkillExtractor
from app.matching.matcher import MatchingEngine
from app.models.schemas import ParsedResumeResponse, MatchRequest, MatchResponse

router = APIRouter()
skill_extractor = SkillExtractor()
matching_engine = MatchingEngine()

@router.get("/health")
def health_check():
    return {"status": "ok", "service": "nlp-service", "version": "1.0.0"}

@router.post("/extract/resume", response_model=ParsedResumeResponse)
async def extract_resume(file: UploadFile = File(...)):
    """Upload PDF, DOCX, or TXT resume file and return extracted sections & skills."""
    try:
        content = await file.read()
        raw_text, metadata = DocumentParser.extract_text(content, file.filename)
        cleaned_text = TextCleaner.clean_text(raw_text)
        sections = TextCleaner.detect_sections(cleaned_text)
        skills = skill_extractor.extract_skills(cleaned_text)
        keywords = TextCleaner.extract_keywords(cleaned_text)
        
        words = cleaned_text.split()
        
        return ParsedResumeResponse(
            file_name=file.filename,
            file_type=metadata.get("format", "unknown"),
            char_count=len(cleaned_text),
            word_count=len(words),
            raw_text=cleaned_text,
            sections=sections,
            skills=skills,
            keywords=keywords
        )
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing document: {str(e)}")

@router.post("/match", response_model=MatchResponse)
async def match_resume_and_job(payload: MatchRequest):
    """Match resume text against job description and return score breakdown."""
    if not payload.resume_text.strip() or not payload.job_description.strip():
        raise HTTPException(status_code=400, detail="Both resume_text and job_description must be non-empty strings.")
        
    result = matching_engine.match(payload.resume_text, payload.job_description)
    return result
