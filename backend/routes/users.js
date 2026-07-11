// routes/users.js
const express = require('express');
const bcrypt  = require('bcrypt');
const db      = require('../db');
const { authMiddleware } = require('../middleware/auth');
const router  = express.Router();

/* GET /api/users/profile */
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT user_id, username, email, full_name, bio, profile_picture,
              account_status, preferred_language, push_notifications,
              email_notifications, last_active, created_at
       FROM users WHERE user_id = ?`,
      [req.user.id]
    );
    if (!rows.length) return res.status(404).json({ success: false, message: 'User not found.' });

    const user = rows[0];

    // Fetch achievements
    const [achievements] = await db.query(
      `SELECT a.*, ua.earned_at FROM achievements a
       JOIN user_achievements ua ON a.achievement_id = ua.achievement_id
       WHERE ua.user_id = ?`,
      [req.user.id]
    );

    // Fetch genre interests
    const [interests] = await db.query(
      `SELECT g.* FROM genres g
       JOIN user_genre_interests ug ON g.genre_id = ug.genre_id
       WHERE ug.user_id = ?`,
      [req.user.id]
    );

    // Stats
    const [stats] = await db.query(
      `SELECT
        (SELECT COUNT(*) FROM watchlists WHERE user_id = ?) AS watchlist_count,
        (SELECT COUNT(*) FROM reviews WHERE user_id = ?)    AS review_count,
        (SELECT COALESCE(SUM(a2.points_reward),0) FROM user_achievements ua2
         JOIN achievements a2 ON ua2.achievement_id = a2.achievement_id
         WHERE ua2.user_id = ?)                             AS total_points`,
      [req.user.id, req.user.id, req.user.id]
    );

    res.json({ success: true, data: { ...user, achievements, interests, ...stats[0] } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* PUT /api/users/profile */
router.put('/profile', authMiddleware, async (req, res) => {
  const { full_name, bio, profile_picture, preferred_language,
          push_notifications, email_notifications } = req.body;
  try {
    await db.query(
      `UPDATE users SET full_name=?, bio=?, profile_picture=?, preferred_language=?,
        push_notifications=?, email_notifications=?
       WHERE user_id=?`,
      [full_name, bio, profile_picture, preferred_language,
       push_notifications, email_notifications, req.user.id]
    );
    res.json({ success: true, message: 'Profile updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* POST /api/users/interests */
router.post('/interests', authMiddleware, async (req, res) => {
  const { genre_ids } = req.body;
  if (!genre_ids?.length) return res.status(400).json({ success: false, message: 'genre_ids required.' });
  try {
    await db.query('DELETE FROM user_genre_interests WHERE user_id = ?', [req.user.id]);
    const vals = genre_ids.map(g => [req.user.id, g]);
    await db.query('INSERT INTO user_genre_interests (user_id, genre_id) VALUES ?', [vals]);
    // Achievement: Genre Explorer (id=7)
    if (genre_ids.length >= 5) {
      await db.query('INSERT IGNORE INTO user_achievements (user_id, achievement_id) VALUES (?, 7)', [req.user.id]);
    }
    res.json({ success: true, message: 'Interests updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
