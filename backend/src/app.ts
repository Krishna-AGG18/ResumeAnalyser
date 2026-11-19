import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { uploadAndExtractResume } from './controllers/resumeController.js';
import { matchResumeAndJob, getRecentAnalyses, batchMatchResumeAndJobs, deleteAnalysis } from './controllers/analysisController.js';
import { getJobDescriptions, createJobDescription, deleteJobDescription, restoreDefaultJobs } from './controllers/jobController.js';
import { handleOptimizeBullet, handleGenerateCritique, handleOptimizeFullResume, handleGenerateCoverLetter } from './controllers/aiController.js';
import { register, login, getMe } from './controllers/authController.js';
import { requireAuth, optionalAuth } from './middleware/authMiddleware.js';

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

// Neon Auth Endpoints
app.post('/api/auth/register', register);
app.post('/api/auth/login', login);
app.get('/api/auth/me', requireAuth, getMe);

// Express REST API Endpoints with User Context
app.post('/api/resumes/upload', optionalAuth, upload.single('file'), uploadAndExtractResume);
app.post('/api/analyze/match', optionalAuth, matchResumeAndJob);
app.post('/api/analyze/batch-match', optionalAuth, batchMatchResumeAndJobs);
app.get('/api/analyses', optionalAuth, getRecentAnalyses);
app.delete('/api/analyses/:id', optionalAuth, deleteAnalysis);

// NVIDIA Nemotron AI Endpoints
app.post('/api/ai/optimize-bullet', optionalAuth, handleOptimizeBullet);
app.post('/api/ai/optimize-full-resume', optionalAuth, handleOptimizeFullResume);
app.post('/api/ai/critique', optionalAuth, handleGenerateCritique);
app.post('/api/ai/cover-letter', optionalAuth, handleGenerateCoverLetter);

// Job Descriptions API (Neon DB Library)
app.get('/api/jobs', optionalAuth, getJobDescriptions);
app.post('/api/jobs', optionalAuth, createJobDescription);
app.post('/api/jobs/restore-defaults', optionalAuth, restoreDefaultJobs);
app.delete('/api/jobs/:id', optionalAuth, deleteJobDescription);

export default app;
