import { Request, Response } from 'express';
import { NLPService } from '../services/nlpService.js';
import { DbStore } from '../db/store.js';

export async function uploadAndExtractResume(req: Request, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No resume file uploaded.' });
    }

    // Forward file to Python FastAPI NLP service
    const extractionResult = await NLPService.extractResume(req.file.buffer, req.file.originalname);
    
    const resumeId = `res_${Date.now()}`;
    const userId = req.user?.id || 'guest';
    
    // Store record in Neon DB & persistent store
    await DbStore.saveResume({
      id: resumeId,
      user_id: userId,
      file_name: req.file.originalname,
      raw_text: extractionResult.raw_text,
      sections: extractionResult.sections,
      skills: extractionResult.skills,
      created_at: new Date().toISOString()
    });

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
