const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// POST /api/contact - Save contact form submission
router.post('/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate input
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        error: 'Missing required fields: name, email, subject, message'
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'Invalid email format'
      });
    }

    // Insert into database
    const query = 'INSERT INTO contacts (name, email, subject, message, created_at) VALUES (?, ?, ?, ?, NOW())';
    
    pool.query(query, [name, email, subject, message], (error, results) => {
      if (error) {
        console.error('Database error:', error);
        return res.status(500).json({
          error: 'Failed to save contact message. Please try again.',
          details: error.message
        });
      }

      res.json({
        success: true,
        message: 'Contact message received! We will get back to you soon.',
        id: results.insertId
      });
    });
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({
      error: 'Server error',
      details: err.message
    });
  }
});

// GET /api/contact - Get all contact messages (admin)
router.get('/contact', async (req, res) => {
  try {
    const query = 'SELECT * FROM contacts ORDER BY created_at DESC LIMIT 100';
    
    pool.query(query, (error, results) => {
      if (error) {
        console.error('Database error:', error);
        return res.status(500).json({
          error: 'Failed to retrieve contact messages',
          details: error.message
        });
      }

      res.json(results);
    });
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({
      error: 'Server error',
      details: err.message
    });
  }
});

// DELETE /api/contact/:id - Delete a contact message (admin)
router.delete('/contact/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        error: 'Contact ID is required'
      });
    }

    const query = 'DELETE FROM contacts WHERE id = ?';
    
    pool.query(query, [id], (error, results) => {
      if (error) {
        console.error('Database error:', error);
        return res.status(500).json({
          error: 'Failed to delete contact message',
          details: error.message
        });
      }

      if (results.affectedRows === 0) {
        return res.status(404).json({
          error: 'Contact message not found'
        });
      }

      res.json({
        success: true,
        message: 'Contact message deleted successfully'
      });
    });
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({
      error: 'Server error',
      details: err.message
    });
  }
});

module.exports = router;
