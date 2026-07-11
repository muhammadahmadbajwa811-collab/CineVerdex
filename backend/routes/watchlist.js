// routes/watchlist.js
const express = require('express');
const db      = require('../db');
const { authMiddleware } = require('../middleware/auth');
const router  = express.Router();

/* GET /api/watchlist */
router.get('/', authMiddleware, async (req, res) => {
  try {
    const [items] = await db.query(
      `SELECT w.*,
        m.title AS movie_title, m.poster_url AS movie_poster, m.avg_rating AS movie_rating,
        m.runtime AS movie_runtime, m.release_date AS movie_release,
        s.title AS show_title, s.poster_url AS show_poster, s.avg_rating AS show_rating,
        s.total_seasons AS show_seasons
       FROM watchlists w
       LEFT JOIN movies   m ON w.movie_id = m.movie_id
       LEFT JOIN tv_shows s ON w.show_id  = s.show_id
       WHERE w.user_id = ?
       ORDER BY w.added_at DESC`,
      [req.user.id]
    );
    res.json({ success: true, data: items });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* POST /api/watchlist */
router.post('/', authMiddleware, async (req, res) => {
  const { movie_id, show_id, watch_status = 'plan_to_watch' } = req.body;
  if (!movie_id && !show_id) {
    return res.status(400).json({ success: false, message: 'movie_id or show_id required.' });
  }
  try {
    // Prevent duplicates
    const [existing] = await db.query(
      `SELECT watchlist_id FROM watchlists
       WHERE user_id = ? AND (movie_id = ? OR show_id = ?)`,
      [req.user.id, movie_id || null, show_id || null]
    );
    if (existing.length) {
      return res.status(409).json({ success: false, message: 'Already in watchlist.' });
    }

    const [result] = await db.query(
      `INSERT INTO watchlists (user_id, movie_id, show_id, watch_status)
       VALUES (?, ?, ?, ?)`,
      [req.user.id, movie_id || null, show_id || null, watch_status]
    );
    res.status(201).json({ success: true, message: 'Added to watchlist.', id: result.insertId });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* PATCH /api/watchlist/:id — update watch_status */
router.patch('/:id', authMiddleware, async (req, res) => {
  const { watch_status } = req.body;
  try {
    await db.query(
      'UPDATE watchlists SET watch_status = ? WHERE watchlist_id = ? AND user_id = ?',
      [watch_status, req.params.id, req.user.id]
    );
    res.json({ success: true, message: 'Status updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* DELETE /api/watchlist/:id */
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await db.query(
      'DELETE FROM watchlists WHERE watchlist_id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    res.json({ success: true, message: 'Removed from watchlist.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
