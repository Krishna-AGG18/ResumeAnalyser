import { Request, Response } from 'express';
import { NLPService } from '../services/nlpService.js';
import { sql } from '../db/neon.js';

export async function matchResumeAndJob(req: Request, res: Response) {
  try {
    const { resumeText, jobDescription, resumeId, jobId } = req.body;

    if (!resumeText || !jobDescription) {
      return res.status(400).json({
        data: null,
        error: { code: 'VALIDATION_ERROR', message: 'Both resumeText and jobDescription are required.' },
      });
    }

    // Invoke Python FastAPI NLP matching engine
    const matchResult = await NLPService.matchResumeAndJob(resumeText, jobDescription);

    const analysisId = `ans_${Date.now()}`;

    // Store analysis result in Neon DB
    try {
      await sql`
        INSERT INTO analyses (id, resume_id, job_id, overall_score, component_scores, matched_skills, missing_skills, related_skills, recommendations)
        VALUES (
          ${analysisId}, 
          ${resumeId || 'manual'}, 
          ${jobId || 'manual'}, 
          ${matchResult.overall_score}, 
          ${JSON.stringify(matchResult.component_scores)}, 
          ${JSON.stringify(matchResult.matched_skills)}, 
          ${JSON.stringify(matchResult.missing_skills)}, 
          ${JSON.stringify(matchResult.related_skills)}, 
          ${JSON.stringify(matchResult.recommendations)}
        );
      `;
    } catch (dbErr) {
      console.warn('Neon DB insert notice (returning live result):', dbErr);
    }

    return res.json({
      data: {
        analysisId,
        ...matchResult,
      },
      error: null,
      meta: { timestamp: new Date().toISOString() },
    });
  } catch (error: any) {
    console.error('Error in matchResumeAndJob:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'MATCHING_ERROR', message: error.message || 'Error executing match analysis' },
    });
  }
}

export async function getRecentAnalyses(req: Request, res: Response) {
  try {
    const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 100);
    const rows = await sql`
      SELECT id, overall_score, component_scores, matched_skills, missing_skills, related_skills, recommendations, created_at 
      FROM analyses 
      ORDER BY created_at DESC 
      LIMIT ${limit};
    `;
    return res.json({ data: rows, error: null });
  } catch (error: any) {
    console.warn('Neon DB select notice (returning empty array):', error);
    return res.json({ data: [], error: null });
  }
}
