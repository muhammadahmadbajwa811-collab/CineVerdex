// server.js — CineVerdex Backend Entry Point
require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const path    = require('path');

const app = express();

// ─── Middleware ───────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:5500', 'http://127.0.0.1:5500'],
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static files (optional — use live server for development)
app.use('/static', express.static(path.join(__dirname, '../frontend')));

// ─── Routes ──────────────────────────────────────────────
app.use('/api/auth',            require('./routes/auth'));
app.use('/api/movies',          require('./routes/movies'));
app.use('/api/tvshows',         require('./routes/tvshows'));
app.use('/api/reviews',         require('./routes/reviews'));
app.use('/api/watchlist',       require('./routes/watchlist'));
app.use('/api/notifications',   require('./routes/notifications'));
app.use('/api/recommendations', require('./routes/recommendations'));
app.use('/api/users',           require('./routes/users'));
app.use('/api/admin',           require('./routes/admin'));

// ─── Genres (public) ─────────────────────────────────────
app.get('/api/genres', async (req, res) => {
  try {
    const db = require('./db');
    const [genres] = await db.query('SELECT * FROM genres ORDER BY genre_name');
    res.json({ success: true, data: genres });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// ─── Health check ─────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'CineVerdex API is running 🎬', version: '1.0.0' });
});

// ─── 404 Handler ──────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.path} not found.` });
});

// ─── Error Handler ────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal server error.' });
});

// ─── Start Server ─────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🎬  CineVerdex API running on http://localhost:${PORT}`);
  console.log(`📖  Health check: http://localhost:${PORT}/api/health\n`);

  // Start daily recommendations cron
  const { scheduleDailyRecommendations } = require('./cron/dailyRecommendations');
  scheduleDailyRecommendations();
});

module.exports = app;
