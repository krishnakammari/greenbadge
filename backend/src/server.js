import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { connectDatabase, getDbMode } from './db/connect.js';
import { UPLOADS_ROOT, getStorageMode } from './middleware/upload.js';
import authRoutes from './routes/auth.js';
import guardRoutes from './routes/guards.js';
import clientRoutes from './routes/clients.js';
import contactRoutes from './routes/contacts.js';
import adminRoutes from './routes/admin.js';

const app = express();
app.set('trust proxy', 1); // Required behind Render / reverse proxy for accurate rate-limit IPs
const PORT = Number(process.env.PORT) || 5001;

// Security headers (allow cross-origin access to uploaded photos in dev & split hosting)
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin) || origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:')) {
        return cb(null, true);
      }
      return cb(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting on form submissions & auth
const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests from this IP. Please try again in a few minutes.' },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please wait a few minutes.' },
});

// Serve uploaded guard photos (local fallback mode)
app.use('/uploads', express.static(UPLOADS_ROOT));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'GreenBadge API',
    dbMode: getDbMode(),
    storageMode: getStorageMode(),
    timestamp: new Date().toISOString(),
  });
});

// Routes
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/guards', formLimiter, guardRoutes);
app.use('/api/clients', formLimiter, clientRoutes);
app.use('/api/contacts', formLimiter, contactRoutes);
app.use('/api/admin', adminRoutes);

// 404 handler
app.use('/api/*', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

// Global error handler
app.use((err, _req, res, _next) => {
  console.error('[API Error]', err);
  res.status(err.status || 500).json({
    error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message || 'Server error.',
  });
});

async function start() {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`🚀 GreenBadge API running on http://localhost:${PORT} (db: ${getDbMode()}, storage: ${getStorageMode()})`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
