// routes/tvshows.js
const express = require('express');
const db      = require('../db');
const { adminMiddleware } = require('../middleware/auth');
const router  = express.Router();

/* ─── GET /api/tvshows ─── */
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 20, search, genre, sort = 'avg_rating', order = 'DESC' } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let where = 'WHERE 1=1';
    const params = [];

    if (search) { where += ' AND s.title LIKE ?'; params.push(`%${search}%`); }
    if (genre)  { where += ' AND g.genre_name = ?'; params.push(genre); }

    const validSort  = ['avg_rating','total_votes','first_air_date','title'];
    const safeSort   = validSort.includes(sort) ? `s.${sort}` : 's.avg_rating';
    const safeOrder  = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    const sql = `
      SELECT DISTINCT s.*,
        GROUP_CONCAT(DISTINCT g.genre_name SEPARATOR ', ') AS genres
      FROM tv_shows s
      LEFT JOIN show_genres sg ON s.show_id = sg.show_id
      LEFT JOIN genres g       ON sg.genre_id = g.genre_id
      ${where}
      GROUP BY s.show_id
      ORDER BY ${safeSort} ${safeOrder}
      LIMIT ? OFFSET ?
    `;
    params.push(parseInt(limit), offset);

    const [shows] = await db.query(sql, params);
    const [countRow] = await db.query(
      `SELECT COUNT(DISTINCT s.show_id) AS total FROM tv_shows s
       LEFT JOIN show_genres sg ON s.show_id = sg.show_id
       LEFT JOIN genres g       ON sg.genre_id = g.genre_id ${where}`,
      params.slice(0, -2)
    );

    res.json({
      success: true,
      data: shows,
      pagination: { page: parseInt(page), limit: parseInt(limit), total: countRow[0].total }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── GET /api/tvshows/:id ─── */
router.get('/:id', async (req, res) => {
  try {
    const [shows] = await db.query('SELECT * FROM tv_shows WHERE show_id = ?', [req.params.id]);
    if (!shows.length) return res.status(404).json({ success: false, message: 'Show not found.' });

    const show = shows[0];
    const [genres]  = await db.query(
      `SELECT g.* FROM genres g JOIN show_genres sg ON g.genre_id = sg.genre_id WHERE sg.show_id = ?`,
      [show.show_id]
    );
    const [reviews] = await db.query(
      `SELECT r.*, u.username, u.profile_picture FROM reviews r
       JOIN users u ON r.user_id = u.user_id
       WHERE r.show_id = ? ORDER BY r.created_at DESC LIMIT 20`,
      [show.show_id]
    );

    res.json({ success: true, data: { ...show, genres, reviews } });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── POST /api/tvshows (admin only) ─── */
router.post('/', adminMiddleware, async (req, res) => {
  const { title, synopsis, first_air_date, latest_episode, num_episodes,
          total_seasons, avg_episode_runtime, poster_url, backdrop_url, genre_ids } = req.body;
  if (!title) return res.status(400).json({ success: false, message: 'Title required.' });

  try {
    const [result] = await db.query(
      `INSERT INTO tv_shows (title, synopsis, first_air_date, latest_episode, num_episodes,
        total_seasons, avg_episode_runtime, poster_url, backdrop_url, added_by_admin)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, synopsis, first_air_date, latest_episode, num_episodes,
       total_seasons, avg_episode_runtime, poster_url, backdrop_url, req.user.id]
    );
    const showId = result.insertId;

    if (genre_ids?.length) {
      const vals = genre_ids.map(g => [showId, g]);
      await db.query('INSERT INTO show_genres (show_id, genre_id) VALUES ?', [vals]);
    }

    res.status(201).json({ success: true, message: 'TV Show added.', id: showId });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── PUT /api/tvshows/:id (admin only) ─── */
router.put('/:id', adminMiddleware, async (req, res) => {
  const { title, synopsis, first_air_date, latest_episode, num_episodes,
          total_seasons, avg_episode_runtime, poster_url, backdrop_url } = req.body;
  try {
    await db.query(
      `UPDATE tv_shows SET title=?, synopsis=?, first_air_date=?, latest_episode=?,
        num_episodes=?, total_seasons=?, avg_episode_runtime=?, poster_url=?, backdrop_url=?
       WHERE show_id=?`,
      [title, synopsis, first_air_date, latest_episode, num_episodes,
       total_seasons, avg_episode_runtime, poster_url, backdrop_url, req.params.id]
    );
    res.json({ success: true, message: 'TV Show updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── DELETE /api/tvshows/:id (admin only) ─── */
router.delete('/:id', adminMiddleware, async (req, res) => {
  try {
    await db.query('DELETE FROM tv_shows WHERE show_id = ?', [req.params.id]);
    res.json({ success: true, message: 'TV Show deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
