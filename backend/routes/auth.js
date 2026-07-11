// routes/auth.js
const express = require('express');
const bcrypt  = require('bcrypt');
const jwt     = require('jsonwebtoken');
const db      = require('../db');
const router  = express.Router();

const SALT_ROUNDS = 10;

/* ─────────────────────────────────────────
   POST /api/auth/register
───────────────────────────────────────── */
router.post('/register', async (req, res) => {
  const { username, email, password, full_name } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ success: false, message: 'Username, email and password are required.' });
  }

  try {
    // Check duplicates
    const [existing] = await db.query(
      'SELECT user_id FROM users WHERE username = ? OR email = ?',
      [username, email]
    );
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: 'Username or email already in use.' });
    }

    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const profilePic = `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`;

    const [result] = await db.query(
      `INSERT INTO users (username, email, password_hash, full_name, profile_picture)
       VALUES (?, ?, ?, ?, ?)`,
      [username, email, hash, full_name || username, profilePic]
    );

    const token = jwt.sign(
      { id: result.insertId, username, email, role: 'user' },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    // Award first achievement
    await db.query(
      'INSERT IGNORE INTO user_achievements (user_id, achievement_id) VALUES (?, 1)',
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: 'Account created successfully!',
      token,
      user: { id: result.insertId, username, email, full_name: full_name || username, role: 'user' }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─────────────────────────────────────────
   POST /api/auth/login
───────────────────────────────────────── */
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  try {
    const [rows] = await db.query(
      'SELECT * FROM users WHERE email = ? AND account_status = "active"',
      [email]
    );
    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    // Update last_active
    await db.query('UPDATE users SET last_active = NOW() WHERE user_id = ?', [user.user_id]);

    const token = jwt.sign(
      { id: user.user_id, username: user.username, email: user.email, role: 'user' },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({
      success: true,
      token,
      user: {
        id:              user.user_id,
        username:        user.username,
        email:           user.email,
        full_name:       user.full_name,
        profile_picture: user.profile_picture,
        role:            'user'
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

/* ─────────────────────────────────────────
   POST /api/auth/admin/login
───────────────────────────────────────── */
router.post('/admin/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  try {
    const [rows] = await db.query(
      'SELECT * FROM admins WHERE email = ? AND is_active = 1',
      [email]
    );
    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
    }

    const admin = rows[0];
    const match = await bcrypt.compare(password, admin.password_hash);
    if (!match) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
    }

    const token = jwt.sign(
      { id: admin.admin_id, username: admin.username, email: admin.email, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({
      success: true,
      token,
      user: {
        id:        admin.admin_id,
        username:  admin.username,
        email:     admin.email,
        full_name: admin.full_name,
        role:      'admin'
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
