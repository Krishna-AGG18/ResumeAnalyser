import { Request, Response } from 'express';
import { sql } from '../db/neon.js';

export async function getJobDescriptions(req: Request, res: Response) {
  try {
    const rows = await sql`
      SELECT 
        id, 
        title, 
        role, 
        raw_text, 
        required_skills, 
        created_at
      FROM job_descriptions
      ORDER BY created_at ASC
    `;

    return res.json({
      data: rows,
      error: null,
      meta: { count: rows.length, timestamp: new Date().toISOString() },
    });
  } catch (error: any) {
    console.error('Error fetching job descriptions from Neon DB:', error);
    return res.status(500).json({
      data: [],
      error: { code: 'DATABASE_ERROR', message: error.message || 'Failed to fetch job descriptions' },
    });
  }
}

export async function createJobDescription(req: Request, res: Response) {
  try {
    const { title, role, raw_text, required_skills } = req.body;

    if (!title || !raw_text) {
      return res.status(400).json({
        data: null,
        error: { code: 'VALIDATION_ERROR', message: 'Both title and raw_text are required.' },
      });
    }

    const id = `job_${Date.now()}`;
    const skillsJson = JSON.stringify(required_skills || []);
    const assignedRole = role || 'Custom Role';

    const inserted = await sql`
      INSERT INTO job_descriptions (id, title, role, raw_text, required_skills)
      VALUES (${id}, ${title}, ${assignedRole}, ${raw_text}, ${skillsJson}::jsonb)
      RETURNING id, title, role, raw_text, required_skills, created_at;
    `;

    return res.status(201).json({
      data: inserted[0],
      error: null,
    });
  } catch (error: any) {
    console.error('Error creating job description in Neon DB:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'DATABASE_ERROR', message: error.message || 'Failed to save job description' },
    });
  }
}

export async function deleteJobDescription(req: Request, res: Response) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        data: null,
        error: { code: 'VALIDATION_ERROR', message: 'Job ID is required.' },
      });
    }

    await sql`
      DELETE FROM job_descriptions
      WHERE id = ${id};
    `;

    return res.json({
      data: { id, deleted: true },
      error: null,
    });
  } catch (error: any) {
    console.error('Error deleting job description from Neon DB:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'DATABASE_ERROR', message: error.message || 'Failed to delete job description' },
    });
  }
}
