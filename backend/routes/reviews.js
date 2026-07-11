// routes/reviews.js
const express = require('express');
const db      = require('../db');
const { authMiddleware } = require('../middleware/auth');
const router  = express.Router();

/* POST /api/reviews */
router.post('/', authMiddleware, async (req, res) => {
  const { movie_id, show_id, rating, content, contains_spoilers } = req.body;
  if (!rating || (!movie_id && !show_id)) {
    return res.status(400).json({ success: false, message: 'Rating and movie/show id required.' });
  }
  try {
    const [result] = await db.query(
      `INSERT INTO reviews (user_id, movie_id, show_id, rating, content, contains_spoilers)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.user.id, movie_id || null, show_id || null, rating, content, contains_spoilers || false]
    );
    // Update avg_rating on movie/show
    if (movie_id) {
      await db.query(
        `UPDATE movies SET
          avg_rating = (SELECT AVG(rating) FROM reviews WHERE movie_id = ?),
          total_votes = (SELECT COUNT(*) FROM reviews WHERE movie_id = ?)
         WHERE movie_id = ?`,
        [movie_id, movie_id, movie_id]
      );
    }
    if (show_id) {
      await db.query(
        `UPDATE tv_shows SET
          avg_rating = (SELECT AVG(rating) FROM reviews WHERE show_id = ?),
          total_votes = (SELECT COUNT(*) FROM reviews WHERE show_id = ?)
         WHERE show_id = ?`,
        [show_id, show_id, show_id]
      );
    }

    // Achievement: wrote a review (id=5)
    await db.query('INSERT IGNORE INTO user_achievements (user_id, achievement_id) VALUES (?, 5)', [req.user.id]);

    res.status(201).json({ success: true, message: 'Review submitted.', id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* DELETE /api/reviews/:id */
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT user_id FROM reviews WHERE review_id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Review not found.' });
    if (rows[0].user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }
    await db.query('DELETE FROM reviews WHERE review_id = ?', [req.params.id]);
    res.json({ success: true, message: 'Review deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
