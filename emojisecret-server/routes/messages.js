const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// Get all messages
router.get('/messages', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query(
        'SELECT id, original_text, encrypted_text, message_type, created_at FROM messages ORDER BY created_at DESC LIMIT 100'
      );
      res.json({ success: true, messages: rows });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Fetch messages error:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Get message by ID
router.get('/messages/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query(
        'SELECT * FROM messages WHERE id = ?',
        [id]
      );
      if (rows.length === 0) {
        return res.status(404).json({ error: 'Message not found' });
      }
      res.json({ success: true, message: rows[0] });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Fetch message error:', error);
    res.status(500).json({ error: 'Failed to fetch message' });
  }
});

// Delete message
router.delete('/messages/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    try {
      await connection.query('DELETE FROM messages WHERE id = ?', [id]);
      res.json({ success: true, message: 'Message deleted' });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Delete message error:', error);
    res.status(500).json({ error: 'Failed to delete message' });
  }
});

module.exports = router;
