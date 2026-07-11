// seed-notifications.js
// Run once from backend folder: node seed-notifications.js
// Seeds daily recommendations + notifications for ALL active users immediately
require('dotenv').config();
const db = require('./db');

async function seedNotifications() {
  console.log('\n🎬  CineVerdex — Seed Notifications & Recommendations\n');

  try {
    // Get all active users
    const [users] = await db.query(
      "SELECT user_id, username, push_notifications FROM users WHERE account_status = 'active'"
    );
    console.log(`👥  Found ${users.length} active user(s)`);

    if (users.length === 0) {
      console.log('⚠️  No active users found. Register first then run this again.\n');
      process.exit(0);
    }

    // Get top movies to use as recommendations
    const [movies] = await db.query(
      `SELECT m.movie_id, m.title, m.synopsis, m.avg_rating, m.poster_url
       FROM movies m ORDER BY m.avg_rating DESC, m.total_votes DESC LIMIT 12`
    );

    if (movies.length === 0) {
      console.log('⚠️  No movies found. Make sure schema.sql was imported.\n');
      process.exit(0);
    }

    let recCount   = 0;
    let notifCount = 0;

    for (let i = 0; i < users.length; i++) {
      const user  = users[i];
      // Rotate movies so each user gets a different one
      const movie = movies[i % movies.length];
      const reason = `Top-rated pick personalised for you. Rated ${parseFloat(movie.avg_rating).toFixed(1)}/5 ⭐`;

      // Insert recommendation
      await db.query(
        `INSERT INTO recommendations (user_id, movie_id, reason, is_daily)
         VALUES (?, ?, ?, 1)`,
        [user.user_id, movie.movie_id, reason]
      );
      recCount++;

      // Insert notification
      await db.query(
        `INSERT INTO notifications (user_id, movie_id, message)
         VALUES (?, ?, ?)`,
        [
          user.user_id,
          movie.movie_id,
          `🎬 Today's Pick: "${movie.title}" — ${(movie.synopsis || '').slice(0, 90)}…`
        ]
      );
      notifCount++;
      console.log(`  ✅  @${user.username} → "${movie.title}"`);
    }

    // Also add a welcome notification for each user
    for (const user of users) {
      await db.query(
        `INSERT INTO notifications (user_id, message) VALUES (?, ?)`,
        [user.user_id, '👋 Welcome to CineVerdex! Your daily movie picks will appear here every morning.']
      );
    }

    // Add a broadcast-style announcement
    for (const user of users) {
      await db.query(
        `INSERT INTO notifications (user_id, message) VALUES (?, ?)`,
        [user.user_id, '🏆 New content has been added! Check out the latest top-rated movies in our collection.']
      );
    }

    console.log(`\n✨  Done!`);
    console.log(`    📬  ${recCount} recommendation(s) created`);
    console.log(`    🔔  ${notifCount + (users.length * 2)} notification(s) inserted`);
    console.log('\n📋  Refresh the site — click the 🔔 bell icon to see them.\n');

    process.exit(0);
  } catch (err) {
    console.error('\n❌  Error:', err.message);
    console.error(err.stack);
    process.exit(1);
  }
}

seedNotifications();