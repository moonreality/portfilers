require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const dns = require('dns')

dns.setServers(['8.8.8.8', '1.1.1.1']);

const projectRoutes = require('./routes/projects');
const ratingRoutes  = require('./routes/ratings');
const messageRoutes = require('./routes/messages');

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Rate Limiters ─────────────────────────────────────
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests, please try again later.' }
});

const writeLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 min
  max: 20,
  message: { success: false, error: 'Too many write requests, slow down.' }
});

const messageLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hr
  max: 10,
  message: { success: false, error: 'Message limit reached, try again in an hour.' }
});

app.set('trust proxy', 1);
app.use(globalLimiter);

// ── Middleware ────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logger
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// ── Routes ────────────────────────────────────────────
app.use('/api/projects', writeLimiter, projectRoutes);
app.use('/api/ratings',  writeLimiter, ratingRoutes);
app.use('/api/messages', messageLimiter, messageRoutes);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK', uptime: process.uptime(), timestamp: new Date() });
});

// ── 404 Handler ───────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

// ── Global Error Handler ──────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('❌ Unhandled error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message
  });
});

// ── Database + Server Start ────────────────────────────
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio')
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () => {
      console.log(`🚀 Server running → http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });

module.exports = app;
