// cron/dailyRecommendations.js
// Runs every day at 8:00 AM — sends personalized movie recommendation + notification to all active users

const cron = require('node-cron');
const db   = require('../db');

const runDailyRecommendations = async () => {
  console.log('🎬  Running daily recommendations cron...');
  const today = new Date().toISOString().split('T')[0];

  try {
    // Check if already ran today
    const [log] = await db.query(
      'SELECT log_id FROM daily_recommendation_log WHERE run_date = ?', [today]
    );
    if (log.length > 0) {
      console.log('⏭️  Daily recommendations already ran today.');
      return;
    }

    // Get all active users
    const [users] = await db.query(
      'SELECT user_id, push_notifications FROM users WHERE account_status = "active"'
    );
    if (!users.length) return;

    let sentCount = 0;
    let globalMovieId = null;

    for (const user of users) {
      // Pick a top-rated movie NOT in their watched list, matching their interests
      const [movies] = await db.query(
        `SELECT m.movie_id, m.title, m.synopsis, m.avg_rating
         FROM movies m
         LEFT JOIN movie_genres mg ON m.movie_id = mg.movie_id
         WHERE m.movie_id NOT IN (
           SELECT COALESCE(movie_id, 0) FROM watchlists
           WHERE user_id = ? AND watch_status IN ('completed','watching')
         )
         AND (
           mg.genre_id IN (
             SELECT genre_id FROM user_genre_interests WHERE user_id = ?
           )
           OR NOT EXISTS (SELECT 1 FROM user_genre_interests WHERE user_id = ?)
         )
         GROUP BY m.movie_id
         ORDER BY m.avg_rating DESC, RAND()
         LIMIT 1`,
        [user.user_id, user.user_id, user.user_id]
      );

      const movie = movies[0];
      if (!movie) continue;

      if (!globalMovieId) globalMovieId = movie.movie_id;

      const reason = `Picked for you based on top ratings and your taste. Rated ${movie.avg_rating}/5.`;
      const message = `🎬 Today's Pick: "${movie.title}" — ${movie.synopsis?.slice(0, 80)}...`;

      // Insert recommendation
      await db.query(
        `INSERT INTO recommendations (user_id, movie_id, reason, is_daily)
         VALUES (?, ?, ?, 1)`,
        [user.user_id, movie.movie_id, reason]
      );

      // Insert notification
      if (user.push_notifications) {
        await db.query(
          `INSERT INTO notifications (user_id, movie_id, message) VALUES (?, ?, ?)`,
          [user.user_id, movie.movie_id, message]
        );
      }
      sentCount++;
    }

    // Log the run
    if (globalMovieId) {
      await db.query(
        'INSERT INTO daily_recommendation_log (run_date, movie_id, sent_count) VALUES (?, ?, ?)',
        [today, globalMovieId, sentCount]
      );
    }

    console.log(`✅  Daily recommendations sent to ${sentCount} users.`);
  } catch (err) {
    console.error('❌  Daily recommendations error:', err.message);
  }
};

// Schedule: every day at 8:00 AM
const scheduleDailyRecommendations = () => {
  cron.schedule('0 8 * * *', runDailyRecommendations, { timezone: 'UTC' });
  console.log('📅  Daily recommendations cron scheduled at 08:00 UTC');
};

module.exports = { scheduleDailyRecommendations, runDailyRecommendations };
