import { Request, Response } from 'express';
import { DbStore } from '../db/store.js';

export async function getJobDescriptions(req: Request, res: Response) {
  try {
    const userId = req.user?.id;
    const rows = await DbStore.getJobs(userId);

    return res.json({
      data: rows,
      error: null,
      meta: { count: rows.length, timestamp: new Date().toISOString() },
    });
  } catch (error: any) {
    console.error('Error fetching job descriptions:', error);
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
    const assignedRole = role || 'Custom Role';
    const userId = req.user?.id || 'system';

    const created = await DbStore.createJob({
      id,
      user_id: userId,
      title,
      role: assignedRole,
      raw_text,
      required_skills: required_skills || [],
      created_at: new Date().toISOString()
    });

    return res.status(201).json({
      data: created,
      error: null,
    });
  } catch (error: any) {
    console.error('Error creating job description:', error);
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

    const userId = req.user?.id;
    const deleted = await DbStore.deleteJob(id, userId);

    return res.json({
      data: { id, deleted },
      error: null,
    });
  } catch (error: any) {
    console.error('Error deleting job description:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'DATABASE_ERROR', message: error.message || 'Failed to delete job description' },
    });
  }
}

export async function restoreDefaultJobs(req: Request, res: Response) {
  try {
    const jobs = await DbStore.restoreDefaultJobs();
    return res.json({
      data: { count: jobs.length, jobs },
      error: null,
    });
  } catch (error: any) {
    console.error('Error restoring default job templates:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'DATABASE_ERROR', message: error.message || 'Failed to restore default jobs' },
    });
  }
}
