import { Request, Response } from 'express';
import { NLPService } from '../services/nlpService.js';
import { sql } from '../db/neon.js';

export async function uploadAndExtractResume(req: Request, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No resume file uploaded.' });
    }

    // Forward file to Python FastAPI NLP service
    const extractionResult = await NLPService.extractResume(req.file.buffer, req.file.originalname);
    
    const resumeId = `res_${Date.now()}`;
    
    // Store record in Neon DB
    try {
      await sql`
        INSERT INTO resumes (id, file_name, raw_text, sections, skills)
        VALUES (${resumeId}, ${req.file.originalname}, ${extractionResult.raw_text}, ${JSON.stringify(extractionResult.sections)}, ${JSON.stringify(extractionResult.skills)});
      `;
    } catch (dbErr) {
      console.warn('Neon DB insert warning (continuing with JSON response):', dbErr);
    }

    return res.json({
      data: {
        resumeId,
        ...extractionResult,
      },
      error: null,
      meta: { timestamp: new Date().toISOString() },
    });
  } catch (error: any) {
    console.error('Error in uploadAndExtractResume:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'PROCESSING_ERROR', message: error.message || 'Error processing resume' },
    });
  }
}
