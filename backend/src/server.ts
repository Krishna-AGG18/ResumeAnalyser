import app from './app.js';
import { initNeonDatabase } from './db/neon.js';

const PORT = process.env.PORT || 5000;

async function startServer() {
  // Initialize Neon DB schema tables
  await initNeonDatabase();

  app.listen(PORT, () => {
    console.log(`🚀 Express Backend API listening on http://localhost:${PORT}`);
  });
}

startServer();
