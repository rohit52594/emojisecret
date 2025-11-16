const mysql = require('mysql2/promise');

const initDB = async () => {
  try {
    // Connect to MySQL without specifying a database
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'rohit',
      password: 'rohitsahu'
    });

    console.log('Connected to MySQL');

    // Create database
    await connection.query('CREATE DATABASE IF NOT EXISTS emojisecret');
    console.log('Database created or already exists');

    // Select database
    await connection.query('USE emojisecret');

    // Create messages table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        original_text LONGTEXT NOT NULL,
        encrypted_text LONGTEXT NOT NULL,
        message_type VARCHAR(50) NOT NULL DEFAULT 'encrypted',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_created_at (created_at),
        INDEX idx_message_type (message_type)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('Messages table created or already exists');

    // Create contacts table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS contacts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        subject VARCHAR(255) NOT NULL,
        message LONGTEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_email (email),
        INDEX idx_created_at (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('Contacts table created or already exists');

    await connection.end();
    console.log('Database initialization completed successfully!');
  } catch (error) {
    console.error('Database initialization error:', error);
    process.exit(1);
  }
};

initDB();
