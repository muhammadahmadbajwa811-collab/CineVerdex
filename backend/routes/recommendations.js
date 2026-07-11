// routes/recommendations.js
const express = require('express');
const db      = require('../db');
const { authMiddleware } = require('../middleware/auth');
const router  = express.Router();

/* GET /api/recommendations — user's recommendations */
router.get('/', authMiddleware, async (req, res) => {
  try {
    const [recs] = await db.query(
      `SELECT r.*,
        m.title AS movie_title, m.poster_url AS movie_poster, m.avg_rating AS movie_rating,
        m.synopsis AS movie_synopsis, m.runtime AS movie_runtime,
        s.title AS show_title, s.poster_url AS show_poster, s.avg_rating AS show_rating
       FROM recommendations r
       LEFT JOIN movies   m ON r.movie_id = m.movie_id
       LEFT JOIN tv_shows s ON r.show_id  = s.show_id
       WHERE r.user_id = ?
       ORDER BY r.sent_at DESC LIMIT 20`,
      [req.user.id]
    );
    res.json({ success: true, data: recs });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* GET /api/recommendations/daily — today's recommendation */
router.get('/daily', authMiddleware, async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const [recs] = await db.query(
      `SELECT r.*,
        m.title AS movie_title, m.poster_url AS movie_poster, m.avg_rating AS movie_rating,
        m.synopsis AS movie_synopsis, m.runtime AS movie_runtime, m.trailer_url,
        GROUP_CONCAT(DISTINCT g.genre_name SEPARATOR ', ') AS genres
       FROM recommendations r
       LEFT JOIN movies m ON r.movie_id = m.movie_id
       LEFT JOIN movie_genres mg ON m.movie_id = mg.movie_id
       LEFT JOIN genres g ON mg.genre_id = g.genre_id
       WHERE r.user_id = ? AND r.is_daily = 1 AND DATE(r.sent_at) = ?
       GROUP BY r.rec_id
       LIMIT 1`,
      [req.user.id, today]
    );

    if (recs.length) {
      res.json({ success: true, data: recs[0] });
    } else {
      // Fallback: pick a random top-rated movie not yet watched
      const [fallback] = await db.query(
        `SELECT m.*,
          GROUP_CONCAT(DISTINCT g.genre_name SEPARATOR ', ') AS genres
         FROM movies m
         LEFT JOIN movie_genres mg ON m.movie_id = mg.movie_id
         LEFT JOIN genres g ON mg.genre_id = g.genre_id
         WHERE m.movie_id NOT IN (
           SELECT COALESCE(movie_id,0) FROM watchlists WHERE user_id = ? AND watch_status = 'completed'
         )
         GROUP BY m.movie_id
         ORDER BY m.avg_rating DESC, RAND()
         LIMIT 1`,
        [req.user.id]
      );
      res.json({ success: true, data: fallback[0] || null });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
