// routes/notifications.js
const express = require('express');
const db      = require('../db');
const { authMiddleware } = require('../middleware/auth');
const router  = express.Router();

/* GET /api/notifications — user's notifications */
router.get('/', authMiddleware, async (req, res) => {
  try {
    const [notifs] = await db.query(
      `SELECT n.*,
        m.title AS movie_title, m.poster_url AS movie_poster,
        s.title AS show_title, s.poster_url AS show_poster
       FROM notifications n
       LEFT JOIN movies   m ON n.movie_id = m.movie_id
       LEFT JOIN tv_shows s ON n.show_id  = s.show_id
       WHERE n.user_id = ?
       ORDER BY n.created_at DESC LIMIT 50`,
      [req.user.id]
    );
    const [unreadCount] = await db.query(
      'SELECT COUNT(*) AS count FROM notifications WHERE user_id = ? AND is_read = 0',
      [req.user.id]
    );
    res.json({ success: true, data: notifs, unread: unreadCount[0].count });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* PATCH /api/notifications/read-all */
router.patch('/read-all', authMiddleware, async (req, res) => {
  try {
    await db.query('UPDATE notifications SET is_read = 1 WHERE user_id = ?', [req.user.id]);
    res.json({ success: true, message: 'All marked as read.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* PATCH /api/notifications/:id/read */
router.patch('/:id/read', authMiddleware, async (req, res) => {
  try {
    await db.query(
      'UPDATE notifications SET is_read = 1 WHERE notif_id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
