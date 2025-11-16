import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8723/api';

function Messages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/messages`);
      setMessages(response.data.messages || []);
      setError('');
    } catch (err) {
      setError('Failed to load messages. Make sure the server is running.');
      console.error('Fetch error:', err);
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteMessage = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/messages/${id}`);
      setMessages(messages.filter(msg => msg.id !== id));
    } catch (err) {
      setError('Failed to delete message');
      console.error('Delete error:', err);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <div className="page-container">
      <h1 className="page-title">📝 Message History</h1>
      <p className="page-subtitle">View all your encrypted and decrypted messages</p>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading messages...</p>
        </div>
      ) : messages.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '2rem',
          color: '#999'
        }}>
          <p style={{ fontSize: '1.1rem' }}>No messages yet. Start encrypting to see them here!</p>
        </div>
      ) : (
        <div className="messages-grid">
          {messages.map((message) => (
            <div key={message.id} className="message-card">
              <div className={`message-type ${message.message_type}`}>
                {message.message_type === 'encrypted' ? '🔒 Encrypted' : '🔓 Decrypted'}
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.85rem', color: '#999', marginBottom: '0.5rem' }}>Original:</div>
                <div className="message-content" style={{
                  backgroundColor: '#f5f5f5',
                  padding: '0.75rem',
                  borderRadius: '5px'
                }}>
                  {message.original_text}
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.85rem', color: '#999', marginBottom: '0.5rem' }}>Encrypted:</div>
                <div className="message-content emoji-result" style={{
                  backgroundColor: '#f5f5f5',
                  padding: '0.75rem',
                  borderRadius: '5px',
                  fontSize: '1.5rem',
                  lineHeight: '2'
                }}>
                  {message.encrypted_text}
                </div>
              </div>

              <div className="message-date">
                📅 {formatDate(message.created_at)}
              </div>

              <button 
                className="btn btn-danger"
                onClick={() => deleteMessage(message.id)}
                style={{ width: '100%' }}
              >
                🗑️ Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <button 
          className="btn btn-primary"
          onClick={fetchMessages}
          disabled={loading}
        >
          🔄 Refresh
        </button>
      </div>
    </div>
  );
}

export default Messages;
