// routes/movies.js
const express = require('express');
const db      = require('../db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const router  = express.Router();

/* ─── GET /api/movies  (list, filter, search, paginate) ─── */
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 20, search, genre, sort = 'avg_rating', order = 'DESC', year } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let where = 'WHERE 1=1';
    const params = [];

    if (search) {
      where += ' AND m.title LIKE ?';
      params.push(`%${search}%`);
    }
    if (year) {
      where += ' AND YEAR(m.release_date) = ?';
      params.push(parseInt(year));
    }
    if (genre) {
      where += ' AND g.genre_name = ?';
      params.push(genre);
    }

    const validSort  = ['avg_rating','total_votes','release_date','title','box_office'];
    const validOrder = ['ASC','DESC'];
    const safeSort   = validSort.includes(sort)  ? `m.${sort}` : 'm.avg_rating';
    const safeOrder  = validOrder.includes(order.toUpperCase()) ? order.toUpperCase() : 'DESC';

    const sql = `
      SELECT DISTINCT m.*,
        GROUP_CONCAT(DISTINCT g.genre_name ORDER BY g.genre_name SEPARATOR ', ') AS genres,
        d.full_name AS director_name
      FROM movies m
      LEFT JOIN movie_genres mg ON m.movie_id = mg.movie_id
      LEFT JOIN genres g        ON mg.genre_id = g.genre_id
      LEFT JOIN movie_directors md ON m.movie_id = md.movie_id
      LEFT JOIN directors d     ON md.director_id = d.director_id
      ${where}
      GROUP BY m.movie_id
      ORDER BY ${safeSort} ${safeOrder}
      LIMIT ? OFFSET ?
    `;
    params.push(parseInt(limit), offset);

    const countSql = `
      SELECT COUNT(DISTINCT m.movie_id) AS total
      FROM movies m
      LEFT JOIN movie_genres mg ON m.movie_id = mg.movie_id
      LEFT JOIN genres g        ON mg.genre_id = g.genre_id
      ${where}
    `;

    const [movies] = await db.query(sql, params);
    const [countRows] = await db.query(countSql, params.slice(0, -2));
    const total = countRows[0].total;

    res.json({
      success: true,
      data: movies,
      pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / parseInt(limit)) }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── GET /api/movies/trending ─── */
router.get('/trending', async (req, res) => {
  try {
    const [movies] = await db.query(`
      SELECT m.*,
        GROUP_CONCAT(DISTINCT g.genre_name SEPARATOR ', ') AS genres
      FROM movies m
      LEFT JOIN movie_genres mg ON m.movie_id = mg.movie_id
      LEFT JOIN genres g        ON mg.genre_id = g.genre_id
      GROUP BY m.movie_id
      ORDER BY m.total_votes DESC, m.avg_rating DESC
      LIMIT 10
    `);
    res.json({ success: true, data: movies });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── GET /api/movies/featured ─── */
router.get('/featured', async (req, res) => {
  try {
    const [movies] = await db.query(`
      SELECT m.*,
        GROUP_CONCAT(DISTINCT g.genre_name SEPARATOR ', ') AS genres,
        d.full_name AS director_name
      FROM movies m
      LEFT JOIN movie_genres mg ON m.movie_id = mg.movie_id
      LEFT JOIN genres g        ON mg.genre_id = g.genre_id
      LEFT JOIN movie_directors md ON m.movie_id = md.movie_id
      LEFT JOIN directors d     ON md.director_id = d.director_id
      WHERE m.avg_rating >= 4.5
      GROUP BY m.movie_id
      ORDER BY m.avg_rating DESC
      LIMIT 5
    `);
    res.json({ success: true, data: movies });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── GET /api/movies/:id ─── */
router.get('/:id', async (req, res) => {
  try {
    const [movies] = await db.query(
      `SELECT m.*, d.full_name AS director_name, d.photo_url AS director_photo,
              d.biography AS director_bio
       FROM movies m
       LEFT JOIN movie_directors md ON m.movie_id = md.movie_id
       LEFT JOIN directors d        ON md.director_id = d.director_id
       WHERE m.movie_id = ?`,
      [req.params.id]
    );
    if (!movies.length) return res.status(404).json({ success: false, message: 'Movie not found.' });

    const movie = movies[0];

    // Fetch genres
    const [genres] = await db.query(
      `SELECT g.genre_id, g.genre_name FROM genres g
       JOIN movie_genres mg ON g.genre_id = mg.genre_id
       WHERE mg.movie_id = ?`, [movie.movie_id]
    );

    // Fetch actors
    const [actors] = await db.query(
      `SELECT a.*, ma.role_name, ma.is_lead FROM actors a
       JOIN movie_actors ma ON a.actor_id = ma.actor_id
       WHERE ma.movie_id = ? ORDER BY ma.is_lead DESC`, [movie.movie_id]
    );

    // Fetch platforms
    const [platforms] = await db.query(
      'SELECT * FROM screening_platforms WHERE movie_id = ?', [movie.movie_id]
    );

    // Fetch theaters
    const [theaters] = await db.query(
      'SELECT * FROM theaters WHERE movie_id = ?', [movie.movie_id]
    );

    // Fetch reviews
    const [reviews] = await db.query(
      `SELECT r.*, u.username, u.profile_picture FROM reviews r
       JOIN users u ON r.user_id = u.user_id
       WHERE r.movie_id = ? ORDER BY r.created_at DESC LIMIT 20`, [movie.movie_id]
    );

    res.json({ success: true, data: { ...movie, genres, actors, platforms, theaters, reviews } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── POST /api/movies  (admin only) ─── */
router.post('/', adminMiddleware, async (req, res) => {
  const { title, synopsis, release_date, budget, box_office, runtime, language,
          trailer_url, poster_url, backdrop_url, genre_ids, director_id, actor_ids } = req.body;

  if (!title) return res.status(400).json({ success: false, message: 'Title is required.' });

  try {
    const [result] = await db.query(
      `INSERT INTO movies (title, synopsis, release_date, budget, box_office, runtime,
        language, trailer_url, poster_url, backdrop_url, added_by_admin)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, synopsis, release_date, budget, box_office, runtime,
       language, trailer_url, poster_url, backdrop_url, req.user.id]
    );
    const movieId = result.insertId;

    if (genre_ids?.length) {
      const genreValues = genre_ids.map(gid => [movieId, gid]);
      await db.query('INSERT INTO movie_genres (movie_id, genre_id) VALUES ?', [genreValues]);
    }
    if (director_id) {
      await db.query('INSERT INTO movie_directors (movie_id, director_id) VALUES (?, ?)', [movieId, director_id]);
    }
    if (actor_ids?.length) {
      const actorValues = actor_ids.map(aid => [movieId, aid]);
      await db.query('INSERT INTO movie_actors (movie_id, actor_id) VALUES ?', [actorValues]);
    }

    res.status(201).json({ success: true, message: 'Movie added.', id: movieId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── PUT /api/movies/:id  (admin only) ─── */
router.put('/:id', adminMiddleware, async (req, res) => {
  const { title, synopsis, release_date, budget, box_office, runtime, language,
          trailer_url, poster_url, backdrop_url } = req.body;
  try {
    await db.query(
      `UPDATE movies SET title=?, synopsis=?, release_date=?, budget=?, box_office=?,
        runtime=?, language=?, trailer_url=?, poster_url=?, backdrop_url=?
       WHERE movie_id=?`,
      [title, synopsis, release_date, budget, box_office, runtime, language,
       trailer_url, poster_url, backdrop_url, req.params.id]
    );
    res.json({ success: true, message: 'Movie updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─── DELETE /api/movies/:id  (admin only) ─── */
router.delete('/:id', adminMiddleware, async (req, res) => {
  try {
    await db.query('DELETE FROM movies WHERE movie_id = ?', [req.params.id]);
    res.json({ success: true, message: 'Movie deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
