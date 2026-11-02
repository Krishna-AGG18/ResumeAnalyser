import app from './app.js';
import { initNeonDatabase } from './db/neon.js';
import { seedDemoUsers } from './controllers/authController.js';

const PORT = process.env.PORT || 5000;

async function startServer() {
  // Initialize Neon DB schema tables
  await initNeonDatabase();
  
  // Seed demo candidate & recruiter profiles
  await seedDemoUsers();

  app.listen(PORT, () => {
    console.log(`🚀 Express Backend API listening on http://localhost:${PORT}`);
  });
}

startServer();
