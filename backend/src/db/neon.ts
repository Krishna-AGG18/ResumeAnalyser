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



    console.log('✅ Neon DB schema tables initialized successfully.');
  } catch (error) {
    console.warn('⚠️ Neon DB connection notice (mock fallback active if offline):', error);
  }
}
