const db = require('../config/db');

async function userMigration() {
  try {
    const sql = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100) UNIQUE,
        password VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    await db.query(sql);

    console.log(" Table created successfully");

  } catch (err) {
    console.error(" Table creation failed:", err);
  }
}

module.exports = userMigration;