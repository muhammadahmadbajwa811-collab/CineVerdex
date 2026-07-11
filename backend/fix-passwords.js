// fix-passwords.js
// Run this ONCE from your backend folder: node fix-passwords.js
require('dotenv').config();
const bcrypt = require('bcrypt');
const db     = require('./db');

async function fixPasswords() {
  console.log('\n🔧  CineVerdex — Password Fix Script\n');

  try {
    const adminHash = await bcrypt.hash('Admin@123',    10);
    const userHash1 = await bcrypt.hash('Password@123', 10);
    const userHash2 = await bcrypt.hash('Password@123', 10);
    const userHash3 = await bcrypt.hash('Password@123', 10);

    // Fix admin
    const [ar] = await db.query(
      'UPDATE admins SET password_hash = ? WHERE email = ?',
      [adminHash, 'admin@cineverdex.com']
    );
    console.log(`✅  Admin password fixed  (admin@cineverdex.com → Admin@123)  rows: ${ar.affectedRows}`);

    // Fix demo users
    const [ur1] = await db.query(
      'UPDATE users SET password_hash = ? WHERE email = ?',
      [userHash1, 'john@example.com']
    );
    console.log(`✅  User 1 password fixed  (john@example.com → Password@123)   rows: ${ur1.affectedRows}`);

    const [ur2] = await db.query(
      'UPDATE users SET password_hash = ? WHERE email = ?',
      [userHash2, 'jane@example.com']
    );
    console.log(`✅  User 2 password fixed  (jane@example.com → Password@123)   rows: ${ur2.affectedRows}`);

    const [ur3] = await db.query(
      'UPDATE users SET password_hash = ? WHERE email = ?',
      [userHash3, 'filmgeek@example.com']
    );
    console.log(`✅  User 3 password fixed  (filmgeek@example.com → Password@123) rows: ${ur3.affectedRows}`);

    console.log('\n✨  All passwords updated successfully!');
    console.log('\n📋  Login credentials:');
    console.log('    Admin → admin@cineverdex.com  /  Admin@123');
    console.log('    User  → john@example.com      /  Password@123\n');

    process.exit(0);
  } catch (err) {
    console.error('❌  Error:', err.message);
    process.exit(1);
  }
}

fixPasswords();