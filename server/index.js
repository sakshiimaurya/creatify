import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import generateAdsRouter from './routes/generateAds.js';
import generateVisualRouter from './routes/generateVisual.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env from project root .env
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'creatify-server' });
});

app.use('/api', generateAdsRouter);
app.use('/api', generateVisualRouter);

app.listen(PORT, () => {
  console.log(`Creatify server listening on http://localhost:${PORT}`);
});
