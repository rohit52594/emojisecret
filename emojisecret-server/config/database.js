const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'rohit',
  password: process.env.DB_PASSWORD || 'rohitsahu',
  database: process.env.DB_NAME || 'emojisecret',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
