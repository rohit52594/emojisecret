#!/bin/bash

# EmojiSecret Database Setup Script
# This script creates the MySQL database and tables
# Usage: bash setup-db.sh

set -e  # Exit on error

echo ""
echo "🔧 EmojiSecret Database Setup"
echo "=============================="
echo ""

# Database credentials
DB_HOST="localhost"
DB_USER="rohit"
DB_PASSWORD="rohitsahu"
DB_NAME="emojisecret"

# Check if mysql command exists
if ! command -v mysql &> /dev/null; then
    echo "❌ Error: mysql command not found!"
    echo ""
    echo "Please install MySQL:"
    echo "  brew install mysql-community-server"
    echo ""
    exit 127
fi

echo "📍 Database Configuration:"
echo "   Host: $DB_HOST"
echo "   User: $DB_USER"
echo "   Database: $DB_NAME"
echo ""

echo "⏳ Creating database and tables..."
echo ""

# Create database and tables using heredoc
mysql -h "$DB_HOST" -u "$DB_USER" -p"$DB_PASSWORD" << 'SQL'
CREATE DATABASE IF NOT EXISTS emojisecret CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE emojisecret;

CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  original_text LONGTEXT NOT NULL,
  encrypted_text LONGTEXT NOT NULL,
  message_type VARCHAR(50) NOT NULL DEFAULT 'encrypted',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_created_at (created_at),
  INDEX idx_message_type (message_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message LONGTEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SQL

echo ""
echo "✅ Database setup completed successfully!"
echo ""
echo "📊 Summary:"
echo "   Database: $DB_NAME"
echo "   Tables created:"
echo "   ├─ messages (encryption history)"
echo "   └─ contacts (contact form submissions)"
echo ""
echo "🚀 Next steps:"
echo "   1. Start backend: cd emojisecret-server && npm run dev"
echo "   2. Start frontend: cd emojisecret-react && npm start"
echo "   3. Open: http://localhost:3000"
echo ""
