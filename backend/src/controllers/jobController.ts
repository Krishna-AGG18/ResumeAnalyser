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

export async function restoreDefaultJobs(req: Request, res: Response) {
  try {
    const defaultJobs = [
      {
        id: 'fullstack-mern',
        title: 'Full-Stack Developer (MERN + FastAPI)',
        role: 'Target Role · High Alignment (Expected ~85%)',
        raw_text: `We are hiring a Full-Stack Web Developer proficient in React, Node.js, Express.js, MongoDB, Python, and FastAPI. The candidate must have experience designing REST APIs with JWT authentication, building responsive UIs using Tailwind CSS, and writing clean JavaScript/TypeScript using Git for version control. Experience with Mongoose and modern component architecture is required.`,
        required_skills: JSON.stringify(['React', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'FastAPI', 'Tailwind CSS', 'TypeScript', 'REST APIs', 'JWT', 'Git', 'Mongoose'])
      },
      {
        id: 'frontend-react',
        title: 'Frontend Engineer (React + TypeScript)',
        role: 'Frontend Focus · Moderate/High Alignment (Expected ~76%)',
        raw_text: `Hiring a Frontend Engineer to architect responsive interfaces. Requirements: Expert knowledge of React, JavaScript, TypeScript, HTML, CSS, Tailwind CSS, and Framer Motion. Experience with REST APIs, component performance optimization, cross-browser responsiveness, and Git version control.`,
        required_skills: JSON.stringify(['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Framer Motion', 'REST APIs', 'Git'])
      },
      {
        id: 'ai-data-engineer',
        title: 'AI & Data Application Developer (Python + ML)',
        role: 'AI Backend · Specialized Alignment (Expected ~77%)',
        raw_text: `Hiring an AI Application Developer. Requirements: Strong Python programming skills, experience with NumPy, Pandas, Scikit-learn, integration of REST APIs and FastAPI microservices. Knowledge of data extraction, model pipelines, and cloud databases like Neon DB or PostgreSQL is a major plus.`,
        required_skills: JSON.stringify(['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'FastAPI', 'REST APIs', 'Neon DB', 'PostgreSQL'])
      },
      {
        id: 'cloud-devops',
        title: 'Cloud & DevOps Engineer (Docker + AWS)',
        role: 'Gap Analysis Test · Low Alignment (Expected ~31%)',
        raw_text: `Hiring DevOps & Site Reliability Engineer. Requirements: Infrastructure as Code (Terraform), AWS (EC2, S3, ECS), Docker containerization, Kubernetes orchestration, CI/CD pipelines (GitHub Actions, Jenkins), Prometheus, Grafana, Linux Administration, and PostgreSQL database cluster management.`,
        required_skills: JSON.stringify(['Docker', 'Kubernetes', 'AWS', 'Terraform', 'CI/CD', 'Prometheus', 'Grafana', 'PostgreSQL', 'Linux'])
      }
    ];

    for (const job of defaultJobs) {
      await sql`
        INSERT INTO job_descriptions (id, title, role, raw_text, required_skills)
        VALUES (${job.id}, ${job.title}, ${job.role}, ${job.raw_text}, ${job.required_skills}::jsonb)
        ON CONFLICT (id) DO UPDATE SET 
          title = EXCLUDED.title,
          role = EXCLUDED.role,
          raw_text = EXCLUDED.raw_text,
          required_skills = EXCLUDED.required_skills;
      `;
    }

    const rows = await sql`
      SELECT id, title, role, raw_text, required_skills, created_at 
      FROM job_descriptions 
      ORDER BY created_at ASC;
    `;

    return res.json({ data: rows, error: null });
  } catch (error: any) {
    console.error('Error restoring default jobs in Neon DB:', error);
    return res.status(500).json({ data: null, error: { message: error.message } });
  }
}
