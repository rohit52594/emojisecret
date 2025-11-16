import React, { useState } from 'react';
import axios from 'axios';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8723/api/contact', formData);
      console.log('Contact form submitted:', response.data);
      
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setError('');
      
      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    } catch (err) {
      console.error('Error submitting contact form:', err);
      setError(err.response?.data?.error || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">💬 Get in Touch</h1>
      <p className="page-subtitle">We'd love to hear from you! Send us a message.</p>

      {submitted && (
        <div className="success-message">
          ✅ Thank you for your message! We'll get back to you soon.
        </div>
      )}

      {error && (
        <div style={{ padding: '1rem', marginBottom: '1rem', backgroundColor: '#fee', border: '1px solid #f99', borderRadius: '5px', color: '#c33' }}>
          ❌ {error}
        </div>
      )}

      <div className="contact-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="text"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What is this about?"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Please share your thoughts, feedback, or questions..."
              style={{ minHeight: '150px' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? '⏳ Sending...' : '📬 Send Message'}
            </button>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => setFormData({ name: '', email: '', subject: '', message: '' })}
              disabled={loading}
            >
              Clear Form
            </button>
          </div>
        </form>

        <div style={{ marginTop: '3rem', padding: '2rem', backgroundColor: '#f9f9f9', borderRadius: '10px' }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>📧 Other Ways to Reach Us</h3>
          <p style={{ marginBottom: '0.5rem' }}>
            <strong>Email:</strong> <a href="mailto:contact@emojisecret.com" style={{ color: '#667eea', textDecoration: 'none' }}>contact@emojisecret.com</a>
          </p>
          <p style={{ marginBottom: '0.5rem' }}>
            <strong>Twitter:</strong> <a href="#" style={{ color: '#667eea', textDecoration: 'none' }}>@EmojiSecret</a>
          </p>
          <p>
            <strong>GitHub:</strong> <a href="#" style={{ color: '#667eea', textDecoration: 'none' }}>github.com/emojisecret</a>
          </p>
        </div>

        <div style={{ marginTop: '2rem', padding: '2rem', backgroundColor: '#f0f0f0', borderRadius: '10px' }}>
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>❓ FAQ</h3>
          <div style={{ marginBottom: '1rem' }}>
            <h4 style={{ color: '#667eea', marginBottom: '0.5rem' }}>Is my data secure?</h4>
            <p>Your messages are encrypted in real-time and can be stored in our secure database. We never share your data with third parties.</p>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <h4 style={{ color: '#667eea', marginBottom: '0.5rem' }}>Can I decrypt any emoji sequence?</h4>
            <p>Only emoji sequences created by our encryption algorithm can be properly decrypted. Random emojis won't work.</p>
          </div>
          <div>
            <h4 style={{ color: '#667eea', marginBottom: '0.5rem' }}>Is there a limit on message length?</h4>
            <p>You can encrypt messages up to several megabytes in size, though we recommend keeping messages reasonably short for best performance.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
