const express = require('express');
const router = express.Router();
const { encryptToEmoji, decryptFromEmoji } = require('../utils/encryption');
const pool = require('../config/database');

// Encrypt endpoint
router.post('/encrypt', async (req, res) => {
  try {
    const { text, secret } = req.body;
    
    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }
    
    // Secret is optional
    const secretCode = secret || '';
    
    const encrypted = encryptToEmoji(text, secretCode);
    
    // Save to database (non-blocking)
    try {
      const connection = await pool.getConnection();
      try {
        await connection.query(
          'INSERT INTO messages (original_text, encrypted_text, message_type) VALUES (?, ?, ?)',
          [text, encrypted, 'encrypted']
        );
      } finally {
        connection.release();
      }
    } catch (dbError) {
      console.warn('Database save warning:', dbError.message);
      // Don't fail the encryption if database save fails
    }
    
    res.json({
      success: true,
      original: text,
      encrypted: encrypted,
      hasSecret: !!secret
    });
  } catch (error) {
    console.error('Encryption error:', error.message);
    res.status(500).json({ error: 'Encryption failed: ' + error.message });
  }
});

// Decrypt endpoint
router.post('/decrypt', async (req, res) => {
  try {
    const { emojis, secret } = req.body;
    
    if (!emojis) {
      return res.status(400).json({ error: 'Emojis are required' });
    }
    
    // Secret is optional
    const secretCode = secret || '';
    
    // Decrypt with validation
    const decryptResult = decryptFromEmoji(emojis, secretCode);
    
    // Return error if decryption failed
    if (!decryptResult.success) {
      return res.status(400).json({ error: decryptResult.error });
    }
    
    const decrypted = decryptResult.text;
    
    // Save to database (non-blocking)
    try {
      const connection = await pool.getConnection();
      try {
        await connection.query(
          'INSERT INTO messages (original_text, encrypted_text, message_type) VALUES (?, ?, ?)',
          [decrypted, emojis, 'decrypted']
        );
      } finally {
        connection.release();
      }
    } catch (dbError) {
      console.warn('Database save warning:', dbError.message);
      // Don't fail the decryption if database save fails
    }
    
    res.json({
      success: true,
      encrypted: emojis,
      decrypted: decrypted,
      hasSecret: !!secret
    });
  } catch (error) {
    console.error('Decryption error:', error.message);
    res.status(500).json({ error: 'Decryption failed: ' + error.message });
  }
});

module.exports = router;
