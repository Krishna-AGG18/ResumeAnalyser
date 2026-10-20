import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://neon_user:neon_password@ep-sample-12345.us-east-2.aws.neon.tech/neondb?sslmode=require';

// Neon Serverless SQL Client
export const sql = neon(DATABASE_URL);

/**
 * Initialize relational database schema tables in Neon DB if they don't exist yet.
 */
export async function initNeonDatabase() {
  try {
    // Create Resumes Table
    await sql`
      CREATE TABLE IF NOT EXISTS resumes (
        id VARCHAR(255) PRIMARY KEY,
        file_name VARCHAR(255) NOT NULL,
        raw_text TEXT NOT NULL,
        sections JSONB NOT NULL DEFAULT '{}',
        skills JSONB NOT NULL DEFAULT '[]',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Create Job Descriptions Table
    await sql`
      CREATE TABLE IF NOT EXISTS job_descriptions (
        id VARCHAR(255) PRIMARY KEY,
        title VARCHAR(255),
        role VARCHAR(255),
        raw_text TEXT NOT NULL,
        required_skills JSONB NOT NULL DEFAULT '[]',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Ensure role column exists if table already existed
    await sql`ALTER TABLE job_descriptions ADD COLUMN IF NOT EXISTS role VARCHAR(255);`;

    // Create Analyses Table
    await sql`
      CREATE TABLE IF NOT EXISTS analyses (
        id VARCHAR(255) PRIMARY KEY,
        resume_id VARCHAR(255),
        job_id VARCHAR(255),
        overall_score NUMERIC(5, 2) NOT NULL,
        component_scores JSONB NOT NULL,
        matched_skills JSONB NOT NULL,
        missing_skills JSONB NOT NULL,
        related_skills JSONB NOT NULL,
        recommendations JSONB NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Auto-seed benchmark job descriptions if table is empty
    const countResult = await sql`SELECT count(*)::int as count FROM job_descriptions`;
    if (countResult[0]?.count === 0) {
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
          ON CONFLICT (id) DO NOTHING;
        `;
      }
      console.log('✅ Seeded 4 default benchmark job descriptions into Neon DB.');
    }

    console.log('✅ Neon DB schema tables initialized successfully.');
  } catch (error) {
    console.warn('⚠️ Neon DB connection notice (mock fallback active if offline):', error);
  }
}
