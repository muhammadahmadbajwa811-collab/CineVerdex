// routes/admin.js
const express = require('express');
const db      = require('../db');
const { adminMiddleware } = require('../middleware/auth');
const router  = express.Router();

/* ─── Dashboard Stats ─── */
router.get('/stats', adminMiddleware, async (req, res) => {
  try {
    const [[movies]]  = await db.query('SELECT COUNT(*) AS count FROM movies');
    const [[shows]]   = await db.query('SELECT COUNT(*) AS count FROM tv_shows');
    const [[users]]   = await db.query('SELECT COUNT(*) AS count FROM users');
    const [[reviews]] = await db.query('SELECT COUNT(*) AS count FROM reviews');
    const [[watchlists]] = await db.query('SELECT COUNT(*) AS count FROM watchlists');

    const [topMovies] = await db.query(
      'SELECT title, avg_rating, total_votes, poster_url FROM movies ORDER BY total_votes DESC LIMIT 5'
    );
    const [recentUsers] = await db.query(
      'SELECT user_id, username, email, full_name, created_at FROM users ORDER BY created_at DESC LIMIT 10'
    );

    res.json({
      success: true,
      stats: {
        movies:     movies.count,
        tvShows:    shows.count,
        users:      users.count,
        reviews:    reviews.count,
        watchlists: watchlists.count
      },
      topMovies,
      recentUsers
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── Users Management ─── */
router.get('/users', adminMiddleware, async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);
    let where = ''; const params = [];
    if (search) { where = 'WHERE username LIKE ? OR email LIKE ?'; params.push(`%${search}%`, `%${search}%`); }

    const [users] = await db.query(
      `SELECT user_id, username, email, full_name, account_status, created_at, last_active
       FROM users ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [...params, parseInt(limit), offset]
    );
    const [[{ total }]] = await db.query(`SELECT COUNT(*) AS total FROM users ${where}`, params);
    res.json({ success: true, data: users, total });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

router.patch('/users/:id/status', adminMiddleware, async (req, res) => {
  const { status } = req.body;
  try {
    await db.query('UPDATE users SET account_status = ? WHERE user_id = ?', [status, req.params.id]);
    res.json({ success: true, message: 'User status updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── Genres Management ─── */
router.get('/genres', adminMiddleware, async (req, res) => {
  try {
    const [genres] = await db.query('SELECT * FROM genres ORDER BY genre_name');
    res.json({ success: true, data: genres });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

router.post('/genres', adminMiddleware, async (req, res) => {
  const { genre_name } = req.body;
  if (!genre_name) return res.status(400).json({ success: false, message: 'Genre name required.' });
  try {
    const [result] = await db.query('INSERT INTO genres (genre_name) VALUES (?)', [genre_name]);
    res.status(201).json({ success: true, id: result.insertId });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ success: false, message: 'Genre already exists.' });
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── Actors Management ─── */
router.get('/actors', adminMiddleware, async (req, res) => {
  try {
    const [actors] = await db.query('SELECT * FROM actors ORDER BY full_name');
    res.json({ success: true, data: actors });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

router.post('/actors', adminMiddleware, async (req, res) => {
  const { full_name, date_of_birth, nationality, biography, photo_url, awards_count } = req.body;
  if (!full_name) return res.status(400).json({ success: false, message: 'full_name required.' });
  try {
    const [r] = await db.query(
      'INSERT INTO actors (full_name, date_of_birth, nationality, biography, photo_url, awards_count) VALUES (?,?,?,?,?,?)',
      [full_name, date_of_birth || null, nationality, biography, photo_url, awards_count || 0]
    );
    res.status(201).json({ success: true, id: r.insertId });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── Directors Management ─── */
router.get('/directors', adminMiddleware, async (req, res) => {
  try {
    const [directors] = await db.query('SELECT * FROM directors ORDER BY full_name');
    res.json({ success: true, data: directors });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

router.post('/directors', adminMiddleware, async (req, res) => {
  const { full_name, date_of_birth, nationality, biography, photo_url, awards_count } = req.body;
  if (!full_name) return res.status(400).json({ success: false, message: 'full_name required.' });
  try {
    const [r] = await db.query(
      'INSERT INTO directors (full_name, date_of_birth, nationality, biography, photo_url, awards_count) VALUES (?,?,?,?,?,?)',
      [full_name, date_of_birth || null, nationality, biography, photo_url, awards_count || 0]
    );
    res.status(201).json({ success: true, id: r.insertId });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── Send notification to all users ─── */
router.post('/notify-all', adminMiddleware, async (req, res) => {
  const { message, movie_id, show_id } = req.body;
  if (!message) return res.status(400).json({ success: false, message: 'Message required.' });
  try {
    const [users] = await db.query('SELECT user_id FROM users WHERE account_status = "active"');
    if (users.length > 0) {
      const vals = users.map(u => [u.user_id, movie_id || null, show_id || null, message]);
      await db.query('INSERT INTO notifications (user_id, movie_id, show_id, message) VALUES ?', [vals]);
    }
    res.json({ success: true, message: `Notification sent to ${users.length} users.` });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
