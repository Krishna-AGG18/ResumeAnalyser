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

export async function batchMatchResumeAndJobs(req: Request, res: Response) {
  try {
    const { resumeText, jobs } = req.body;

    if (!resumeText || !Array.isArray(jobs) || jobs.length === 0) {
      return res.status(400).json({
        data: null,
        error: { code: 'VALIDATION_ERROR', message: 'resumeText and an array of jobs are required.' },
      });
    }

    // Match candidate resume against each job concurrently
    const results = await Promise.all(
      jobs.map(async (job: any) => {
        try {
          const jdContent = job.raw_text || job.text || '';
          if (!jdContent.trim()) {
            return null;
          }
          const matchResult = await NLPService.matchResumeAndJob(resumeText, jdContent);
          return {
            jobId: job.id,
            title: job.title || 'Target Job',
            role: job.role || 'Benchmark Role',
            raw_text: jdContent,
            overall_score: matchResult.overall_score,
            component_scores: matchResult.component_scores,
            matched_skills_count: matchResult.matched_skills.length,
            missing_skills_count: matchResult.missing_skills.length,
            matched_skills: matchResult.matched_skills,
            missing_skills: matchResult.missing_skills,
            recommendations: matchResult.recommendations,
          };
        } catch (err: any) {
          console.warn(`Notice matching job ${job.id}:`, err?.message);
          return null;
        }
      })
    );

    const validRankings = results.filter(Boolean) as any[];
    // Sort descending by overall_score
    validRankings.sort((a, b) => b.overall_score - a.overall_score);

    return res.json({
      data: {
        totalEvaluated: validRankings.length,
        rankings: validRankings,
      },
      error: null,
      meta: { timestamp: new Date().toISOString() },
    });
  } catch (error: any) {
    console.error('Error in batchMatchResumeAndJobs:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'BATCH_MATCHING_ERROR', message: error.message || 'Error executing batch match' },
    });
  }
}

export async function deleteAnalysis(req: Request, res: Response) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        data: null,
        error: { code: 'VALIDATION_ERROR', message: 'Analysis ID parameter is required.' },
      });
    }

    await sql`
      DELETE FROM analyses 
      WHERE id = ${id};
    `;

    return res.json({
      data: { success: true, id },
      error: null,
      meta: { timestamp: new Date().toISOString() },
    });
  } catch (error: any) {
    console.error('Error deleting analysis from Neon DB:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'DATABASE_ERROR', message: error.message || 'Failed to delete analysis record' },
    });
  }
}


