const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 8723;

// Middleware - CORS with specific options
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: false
}));

app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Import routes
const encryptionRoutes = require('./routes/encryption');
const messageRoutes = require('./routes/messages');
const contactRoutes = require('./routes/contact');

// Use routes
app.use('/api', encryptionRoutes);
app.use('/api', messageRoutes);
app.use('/api', contactRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Root endpoint - prevent 403 error
app.get('/', (req, res) => {
  res.json({ 
    message: 'EmojiSecret API Server',
    version: '1.0.0',
    endpoints: {
      'POST /api/encrypt': 'Encrypt text to emojis',
      'POST /api/decrypt': 'Decrypt emojis to text',
      'GET /api/messages': 'Get all messages',
      'GET /api/messages/:id': 'Get message by ID',
      'DELETE /api/messages/:id': 'Delete message',
      'POST /api/contact': 'Submit contact form',
      'GET /api/contact': 'Get all contact messages (admin)',
      'DELETE /api/contact/:id': 'Delete contact message (admin)',
      'GET /api/health': 'Health check'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Something went wrong!' });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`Port ${port} is busy. Trying 5001...`);
    app.listen(5001, () => console.log(`Server running on http://localhost:5001`));
  } else {
    console.error(err);
  }
});;
