import fs from 'fs';
import path from 'path';
import { sql } from './neon.js';

export interface UserRecord {
  id: string;
  email: string;
  password_hash: string;
  name: string;
  role: 'candidate' | 'recruiter';
  created_at: string;
}

export interface ResumeRecord {
  id: string;
  user_id: string;
  file_name: string;
  raw_text: string;
  sections: any;
  skills: any;
  created_at: string;
}

export interface JobRecord {
  id: string;
  user_id: string;
  title: string;
  role: string;
  raw_text: string;
  required_skills: string[];
  created_at: string;
}

export interface AnalysisRecord {
  id: string;
  user_id: string;
  resume_id: string;
  job_id: string;
  overall_score: number;
  component_scores: any;
  matched_skills: string[];
  missing_skills: string[];
  related_skills: any[];
  recommendations: string[];
  created_at: string;
}

interface LocalSchema {
  users: UserRecord[];
  resumes: ResumeRecord[];
  jobs: JobRecord[];
  analyses: AnalysisRecord[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'local_db.json');

// Default initial system benchmark jobs
const DEFAULT_JOBS: JobRecord[] = [
  {
    id: 'job_fullstack_benchmark',
    user_id: 'system',
    title: 'Senior Full-Stack Engineer',
    role: 'Full-Stack Developer · Benchmark',
    raw_text: 'We are seeking an experienced Full-Stack Developer proficient in React, TypeScript, Node.js, Express, and Neon DB/PostgreSQL. Experience building RESTful APIs, modern component architectures, and responsive microservices is required.',
    required_skills: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Neon DB', 'REST API'],
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: 'job_frontend_benchmark',
    user_id: 'system',
    title: 'Frontend UI/UX Specialist',
    role: 'Frontend Engineer · Benchmark',
    raw_text: 'Looking for a Frontend Specialist with deep mastery of React, Next.js, TypeScript, Tailwind CSS, and Framer Motion. Must understand component design systems, accessibility standards, and clean UI state management.',
    required_skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    created_at: new Date(Date.now() - 86400000 * 4).toISOString(),
  },
  {
    id: 'job_backend_benchmark',
    user_id: 'system',
    title: 'Backend & Cloud DevOps Engineer',
    role: 'Backend / DevOps · Benchmark',
    raw_text: 'Hiring a Backend Engineer skilled in Python (FastAPI), Node.js, Docker, Kubernetes, AWS, and PostgreSQL. Strong expertise in microservice architectures, caching with Redis, and CI/CD automation pipelines is required.',
    required_skills: ['Python', 'FastAPI', 'Docker', 'Kubernetes', 'AWS', 'PostgreSQL', 'Redis', 'CI/CD'],
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
  }
];

// Helper to ensure data directory and file exist
function getLocalData(): LocalSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      const initial: LocalSchema = {
        users: [],
        resumes: [],
        jobs: DEFAULT_JOBS,
        analyses: []
      };
      fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
      return initial;
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading local data store:', err);
    return { users: [], resumes: [], jobs: DEFAULT_JOBS, analyses: [] };
  }
}

function saveLocalData(data: LocalSchema): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Error persisting local data store:', err);
  }
}

export class DbStore {
  // USER METHODS
  static async createUser(user: UserRecord): Promise<UserRecord> {
    try {
      await sql`
        INSERT INTO users (id, email, password_hash, name, role, created_at)
        VALUES (${user.id}, ${user.email}, ${user.password_hash}, ${user.name}, ${user.role}, ${user.created_at})
      `;
    } catch (neonErr) {
      console.warn('Neon DB createUser notice (persisting to local store):', neonErr);
    }
    // Always persist to local store as well for reliable caching
    const data = getLocalData();
    const existingIndex = data.users.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
    if (existingIndex >= 0) {
      data.users[existingIndex] = user;
    } else {
      data.users.push(user);
    }
    saveLocalData(data);
    return user;
  }

  static async findUserByEmail(email: string): Promise<UserRecord | null> {
    try {
      const rows = await sql`
        SELECT id, email, password_hash, name, role, created_at
        FROM users
        WHERE email = ${email.toLowerCase().trim()}
        LIMIT 1
      `;
      if (rows && rows.length > 0) {
        return rows[0] as UserRecord;
      }
    } catch (neonErr) {
      // fallback to local store
    }
    const data = getLocalData();
    return data.users.find(u => u.email.toLowerCase() === email.toLowerCase().trim()) || null;
  }

  static async findUserById(id: string): Promise<UserRecord | null> {
    try {
      const rows = await sql`
        SELECT id, email, password_hash, name, role, created_at
        FROM users
        WHERE id = ${id}
        LIMIT 1
      `;
      if (rows && rows.length > 0) {
        return rows[0] as UserRecord;
      }
    } catch (neonErr) {
      // fallback
    }
    const data = getLocalData();
    return data.users.find(u => u.id === id) || null;
  }

  // RESUME METHODS
  static async saveResume(resume: ResumeRecord): Promise<ResumeRecord> {
    try {
      await sql`
        INSERT INTO resumes (id, user_id, file_name, raw_text, sections, skills, created_at)
        VALUES (
          ${resume.id}, 
          ${resume.user_id}, 
          ${resume.file_name}, 
          ${resume.raw_text}, 
          ${JSON.stringify(resume.sections)}::jsonb, 
          ${JSON.stringify(resume.skills)}::jsonb, 
          ${resume.created_at}
        )
      `;
    } catch (neonErr) {
      console.warn('Neon DB saveResume notice (local store sync):', neonErr);
    }
    const data = getLocalData();
    data.resumes.push(resume);
    saveLocalData(data);
    return resume;
  }

  // JOB METHODS
  static async getJobs(userId?: string): Promise<JobRecord[]> {
    try {
      let rows;
      if (userId) {
        rows = await sql`
          SELECT id, user_id, title, role, raw_text, required_skills, created_at
          FROM job_descriptions
          WHERE user_id = ${userId}
          ORDER BY created_at ASC
        `;
      } else {
        rows = await sql`
          SELECT id, user_id, title, role, raw_text, required_skills, created_at
          FROM job_descriptions
          WHERE user_id = 'guest'
          ORDER BY created_at ASC
        `;
      }
      if (rows && rows.length > 0) {
        return rows.map((r: any) => ({
          id: r.id,
          user_id: r.user_id,
          title: r.title,
          role: r.role || 'Custom Role',
          raw_text: r.raw_text,
          required_skills: typeof r.required_skills === 'string' ? JSON.parse(r.required_skills) : (r.required_skills || []),
          created_at: r.created_at
        }));
      }
    } catch (neonErr) {
      // fallback
    }
    const data = getLocalData();
    if (!userId) {
      return data.jobs.filter(j => j.user_id === 'guest');
    }
    return data.jobs.filter(j => j.user_id === userId);
  }

  static async createJob(job: JobRecord): Promise<JobRecord> {
    try {
      await sql`
        INSERT INTO job_descriptions (id, user_id, title, role, raw_text, required_skills, created_at)
        VALUES (
          ${job.id},
          ${job.user_id},
          ${job.title},
          ${job.role},
          ${job.raw_text},
          ${JSON.stringify(job.required_skills)}::jsonb,
          ${job.created_at}
        )
      `;
    } catch (neonErr) {
      console.warn('Neon DB createJob notice (local store sync):', neonErr);
    }
    const data = getLocalData();
    data.jobs.push(job);
    saveLocalData(data);
    return job;
  }

  static async deleteJob(id: string, userId?: string): Promise<boolean> {
    try {
      if (userId) {
        await sql`
          DELETE FROM job_descriptions
          WHERE id = ${id} AND (user_id = ${userId} OR user_id != 'system')
        `;
      } else {
        await sql`DELETE FROM job_descriptions WHERE id = ${id}`;
      }
    } catch (neonErr) {
      // fallback
    }
    const data = getLocalData();
    const initialLen = data.jobs.length;
    data.jobs = data.jobs.filter(j => {
      if (j.id !== id) return true;
      if (j.user_id === 'system') return false; // allow removing from active list
      if (userId && j.user_id !== userId) return true;
      return false;
    });
    saveLocalData(data);
    return data.jobs.length < initialLen;
  }

  static async restoreDefaultJobs(): Promise<JobRecord[]> {
    const data = getLocalData();
    // Keep user's custom jobs, re-inject defaults
    const userCustomJobs = data.jobs.filter(j => j.user_id !== 'system');
    data.jobs = [...DEFAULT_JOBS, ...userCustomJobs];
    saveLocalData(data);
    return data.jobs;
  }

  // ANALYSIS METHODS
  static async saveAnalysis(analysis: AnalysisRecord): Promise<AnalysisRecord> {
    try {
      await sql`
        INSERT INTO analyses (id, user_id, resume_id, job_id, overall_score, component_scores, matched_skills, missing_skills, related_skills, recommendations, created_at)
        VALUES (
          ${analysis.id},
          ${analysis.user_id},
          ${analysis.resume_id},
          ${analysis.job_id},
          ${analysis.overall_score},
          ${JSON.stringify(analysis.component_scores)}::jsonb,
          ${JSON.stringify(analysis.matched_skills)}::jsonb,
          ${JSON.stringify(analysis.missing_skills)}::jsonb,
          ${JSON.stringify(analysis.related_skills)}::jsonb,
          ${JSON.stringify(analysis.recommendations)}::jsonb,
          ${analysis.created_at}
        )
      `;
    } catch (neonErr) {
      console.warn('Neon DB saveAnalysis notice (local store sync):', neonErr);
    }
    const data = getLocalData();
    data.analyses.unshift(analysis);
    saveLocalData(data);
    return analysis;
  }

  static async getAnalyses(userId?: string, limit = 50): Promise<AnalysisRecord[]> {
    try {
      let rows;
      if (userId) {
        rows = await sql`
          SELECT id, user_id, resume_id, job_id, overall_score, component_scores, matched_skills, missing_skills, related_skills, recommendations, created_at
          FROM analyses
          WHERE user_id = ${userId}
          ORDER BY created_at DESC
          LIMIT ${limit}
        `;
      } else {
        rows = await sql`
          SELECT id, user_id, resume_id, job_id, overall_score, component_scores, matched_skills, missing_skills, related_skills, recommendations, created_at
          FROM analyses
          ORDER BY created_at DESC
          LIMIT ${limit}
        `;
      }
      if (rows && rows.length > 0) {
        return rows.map((r: any) => ({
          id: r.id,
          user_id: r.user_id || 'guest',
          resume_id: r.resume_id,
          job_id: r.job_id,
          overall_score: Number(r.overall_score) || 0,
          component_scores: typeof r.component_scores === 'string' ? JSON.parse(r.component_scores) : (r.component_scores || {}),
          matched_skills: typeof r.matched_skills === 'string' ? JSON.parse(r.matched_skills) : (r.matched_skills || []),
          missing_skills: typeof r.missing_skills === 'string' ? JSON.parse(r.missing_skills) : (r.missing_skills || []),
          related_skills: typeof r.related_skills === 'string' ? JSON.parse(r.related_skills) : (r.related_skills || []),
          recommendations: typeof r.recommendations === 'string' ? JSON.parse(r.recommendations) : (r.recommendations || []),
          created_at: r.created_at
        }));
      }
    } catch (neonErr) {
      // fallback
    }
    const data = getLocalData();
    if (userId) {
      return data.analyses.filter(a => a.user_id === userId).slice(0, limit);
    }
    return data.analyses.slice(0, limit);
  }

  static async deleteAnalysis(id: string, userId?: string): Promise<boolean> {
    try {
      if (userId) {
        await sql`DELETE FROM analyses WHERE id = ${id} AND user_id = ${userId}`;
      } else {
        await sql`DELETE FROM analyses WHERE id = ${id}`;
      }
    } catch (neonErr) {
      // fallback
    }
    const data = getLocalData();
    const initialLen = data.analyses.length;
    data.analyses = data.analyses.filter(a => {
      if (a.id !== id) return true;
      if (userId && a.user_id !== userId) return true;
      return false;
    });
    saveLocalData(data);
    return data.analyses.length < initialLen;
  }
}

