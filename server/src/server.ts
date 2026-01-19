// backend/src/server.ts

import dotenv from "dotenv";
dotenv.config();
import express from 'express';
import cors from 'cors';
import { exportRouter } from './routes/export.js';
import { roastRouter } from './routes/roast.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api/export', exportRouter);
app.use('/api/roast', roastRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📦 Export endpoint: http://localhost:${PORT}/api/export`);
  console.log(`🔥 Roast endpoint: http://localhost:${PORT}/api/roast`);
});