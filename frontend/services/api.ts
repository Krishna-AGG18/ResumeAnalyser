const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:5000/api';

export interface AnalysisResponse {
  analysisId: string;
  overall_score: number;
  component_scores: {
    skill_match: number;
    semantic_similarity: number;
    experience_match: number;
    keyword_coverage: number;
    education_match: number;
  };
  matched_skills: string[];
  missing_skills: string[];
  related_skills: Array<{
    required_skill: string;
    evidence_found: string;
    similarity_score: number;
  }>;
  weak_evidence: string[];
  recommendations: string[];
}

export class ApiService {
  /**
   * Upload resume file (PDF/DOCX/TXT) to backend API for NLP extraction
   */
  static async uploadResume(file: File): Promise<any> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/resumes/upload`, {
      method: 'POST',
      body: formData,
    });

    const json = await response.json();
    if (!response.ok || json.error) {
      throw new Error(json.error?.message || 'Failed to parse resume');
    }
    return json.data;
  }

  /**
   * Run semantic resume-job matching and scoring
   */
  static async matchResumeAndJob(resumeText: string, jobDescription: string): Promise<AnalysisResponse> {
    const response = await fetch(`${API_BASE_URL}/analyze/match`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        resumeText,
        jobDescription,
      }),
    });

    const json = await response.json();
    if (!response.ok || json.error) {
      throw new Error(json.error?.message || 'Failed to analyze resume and job description');
    }
    return json.data;
  }
}
