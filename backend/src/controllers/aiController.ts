import { Request, Response } from 'express';
import { optimizeBulletPoint, generateExecutiveCritique, optimizeFullResume, generateCoverLetter } from '../services/aiService.js';

export async function handleOptimizeBullet(req: Request, res: Response) {
  try {
    const { bullet, targetRole, missingSkills } = req.body;

    if (!bullet || typeof bullet !== 'string' || !bullet.trim()) {
      return res.status(400).json({
        data: null,
        error: { code: 'VALIDATION_ERROR', message: 'A non-empty bullet point string is required.' },
      });
    }

    const result = await optimizeBulletPoint(bullet.trim(), targetRole, missingSkills);

    return res.json({
      data: result,
      error: null,
      meta: {
        model: process.env.OPENROUTER_MODEL || 'nvidia/nemotron-3.5-lightning',
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    console.error('Error optimizing bullet point with Nemotron:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'AI_SERVICE_ERROR', message: error.message || 'Failed to optimize bullet point' },
    });
  }
}

export async function handleGenerateCritique(req: Request, res: Response) {
  try {
    const { resumeText, jobDescription, overallScore, matchedSkills, missingSkills } = req.body;

    if (!resumeText || !jobDescription) {
      return res.status(400).json({
        data: null,
        error: { code: 'VALIDATION_ERROR', message: 'Both resumeText and jobDescription are required.' },
      });
    }

    const result = await generateExecutiveCritique(
      resumeText,
      jobDescription,
      overallScore,
      matchedSkills,
      missingSkills
    );

    return res.json({
      data: result,
      error: null,
      meta: {
        model: process.env.OPENROUTER_MODEL || 'nvidia/nemotron-3.5-lightning',
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    console.error('Error generating executive critique with Nemotron:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'AI_SERVICE_ERROR', message: error.message || 'Failed to generate AI executive critique' },
    });
  }
}

export async function handleOptimizeFullResume(req: Request, res: Response) {
  try {
    const { resumeText, targetRole, missingSkills } = req.body;

    if (!resumeText || typeof resumeText !== 'string' || !resumeText.trim()) {
      return res.status(400).json({
        data: null,
        error: { code: 'VALIDATION_ERROR', message: 'A non-empty resumeText string is required.' },
      });
    }

    const result = await optimizeFullResume(resumeText.trim(), targetRole, missingSkills);

    return res.json({
      data: result,
      error: null,
      meta: {
        model: process.env.OPENROUTER_MODEL || 'nvidia/nemotron-3.5-lightning',
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    console.error('Error optimizing full resume with Nemotron:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'AI_SERVICE_ERROR', message: error.message || 'Failed to optimize full resume' },
    });
  }
}

export async function handleGenerateCoverLetter(req: Request, res: Response) {
  try {
    const { resumeText, jobDescription, targetRole, matchedSkills, missingSkills, candidateName, tone } = req.body;

    if (!resumeText || typeof resumeText !== 'string' || !resumeText.trim()) {
      return res.status(400).json({
        data: null,
        error: { code: 'VALIDATION_ERROR', message: 'Candidate resume text is required.' },
      });
    }

    if (!jobDescription || typeof jobDescription !== 'string' || !jobDescription.trim()) {
      return res.status(400).json({
        data: null,
        error: { code: 'VALIDATION_ERROR', message: 'Target job description is required.' },
      });
    }

    const result = await generateCoverLetter(
      resumeText.trim(),
      jobDescription.trim(),
      targetRole || 'Software Engineer',
      matchedSkills || [],
      missingSkills || [],
      candidateName,
      tone || 'executive'
    );

    return res.json({
      data: result,
      error: null,
      meta: {
        model: process.env.OPENROUTER_MODEL || 'nvidia/nemotron-3.5-lightning',
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    console.error('Error generating cover letter with Nemotron:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'AI_SERVICE_ERROR', message: error.message || 'Failed to generate tailored cover letter' },
    });
  }
}
