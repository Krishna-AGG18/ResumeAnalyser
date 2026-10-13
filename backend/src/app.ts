import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { uploadAndExtractResume } from './controllers/resumeController.js';
import { matchResumeAndJob, getRecentAnalyses } from './controllers/analysisController.js';

const upload = multer({ storage: multer.memoryStorage() });
const app = express();

app.use(cors());
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'express-backend', timestamp: new Date().toISOString() });
});

// Express REST API Endpoints
app.post('/api/resumes/upload', upload.single('file'), uploadAndExtractResume);
app.post('/api/analyze/match', matchResumeAndJob);
app.get('/api/analyses', getRecentAnalyses);

export default app;
