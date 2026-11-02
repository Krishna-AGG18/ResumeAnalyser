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
    // Create Users Table for Neon Auth
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(255) PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'candidate',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Create Resumes Table
    await sql`
      CREATE TABLE IF NOT EXISTS resumes (
        id VARCHAR(255) PRIMARY KEY,
        user_id VARCHAR(255) DEFAULT 'guest',
        file_name VARCHAR(255) NOT NULL,
        raw_text TEXT NOT NULL,
        sections JSONB NOT NULL DEFAULT '{}',
        skills JSONB NOT NULL DEFAULT '[]',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Ensure user_id column exists if table already existed
    await sql`ALTER TABLE resumes ADD COLUMN IF NOT EXISTS user_id VARCHAR(255) DEFAULT 'guest';`;

    // Create Job Descriptions Table
    await sql`
      CREATE TABLE IF NOT EXISTS job_descriptions (
        id VARCHAR(255) PRIMARY KEY,
        user_id VARCHAR(255) DEFAULT 'system',
        title VARCHAR(255),
        role VARCHAR(255),
        raw_text TEXT NOT NULL,
        required_skills JSONB NOT NULL DEFAULT '[]',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Ensure role and user_id columns exist if table already existed
    await sql`ALTER TABLE job_descriptions ADD COLUMN IF NOT EXISTS role VARCHAR(255);`;
    await sql`ALTER TABLE job_descriptions ADD COLUMN IF NOT EXISTS user_id VARCHAR(255) DEFAULT 'system';`;

    // Create Analyses Table
    await sql`
      CREATE TABLE IF NOT EXISTS analyses (
        id VARCHAR(255) PRIMARY KEY,
        user_id VARCHAR(255) DEFAULT 'guest',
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

    // Ensure user_id column exists if table already existed
    await sql`ALTER TABLE analyses ADD COLUMN IF NOT EXISTS user_id VARCHAR(255) DEFAULT 'guest';`;

    console.log('✅ Neon DB schema tables initialized successfully.');



    console.log('✅ Neon DB schema tables initialized successfully.');
  } catch (error) {
    console.warn('⚠️ Neon DB connection notice (mock fallback active if offline):', error);
  }
}
