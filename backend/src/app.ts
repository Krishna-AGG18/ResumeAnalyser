import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { uploadAndExtractResume } from './controllers/resumeController.js';
import { matchResumeAndJob, getRecentAnalyses, batchMatchResumeAndJobs, deleteAnalysis } from './controllers/analysisController.js';
import { getJobDescriptions, createJobDescription, deleteJobDescription, restoreDefaultJobs } from './controllers/jobController.js';
import { handleOptimizeBullet, handleGenerateCritique } from './controllers/aiController.js';

const upload = multer({ storage: multer.memoryStorage() });
const app = express();

app.use(cors());
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    service: 'express-backend', 
    ai_model: process.env.OPENROUTER_MODEL || 'nvidia/nemotron-3.5-lightning',
    timestamp: new Date().toISOString() 
  });
});

// Express REST API Endpoints
app.post('/api/resumes/upload', upload.single('file'), uploadAndExtractResume);
app.post('/api/analyze/match', matchResumeAndJob);
app.post('/api/analyze/batch-match', batchMatchResumeAndJobs);
app.get('/api/analyses', getRecentAnalyses);
app.delete('/api/analyses/:id', deleteAnalysis);

// NVIDIA Nemotron AI Endpoints
app.post('/api/ai/optimize-bullet', handleOptimizeBullet);
app.post('/api/ai/critique', handleGenerateCritique);

// Job Descriptions API (Neon DB Library)
app.get('/api/jobs', getJobDescriptions);
app.post('/api/jobs', createJobDescription);
app.post('/api/jobs/restore-defaults', restoreDefaultJobs);
app.delete('/api/jobs/:id', deleteJobDescription);

export default app;
