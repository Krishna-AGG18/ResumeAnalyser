import dotenv from 'dotenv';

dotenv.config();

const NLP_SERVICE_URL = process.env.NLP_SERVICE_URL || 'http://127.0.0.1:8000/api/v1';

export class NLPService {
  /**
   * Forward file buffer to Python FastAPI NLP service for extraction.
   */
  static async extractResume(fileBuffer: Buffer, fileName: string): Promise<any> {
    const formData = new FormData();
    const blob = new Blob([new Uint8Array(fileBuffer)]);
    formData.append('file', blob, fileName);

    const response = await fetch(`${NLP_SERVICE_URL}/extract/resume`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`NLP Service extraction error: ${errorText}`);
    }

    return await response.json();
  }

  /**
   * Send resume text and job description to Python FastAPI NLP service for matching & scoring.
   */
  static async matchResumeAndJob(resumeText: string, jobDescription: string): Promise<any> {
    const response = await fetch(`${NLP_SERVICE_URL}/match`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        resume_text: resumeText,
        job_description: jobDescription,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`NLP Service matching error: ${errorText}`);
    }

    return await response.json();
  }
}
