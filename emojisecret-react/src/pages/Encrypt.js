import React, { useState } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8723/api';

function Encrypt() {
  const [text, setText] = useState('');
  const [secret, setSecret] = useState('');
  const [encrypted, setEncrypted] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleEncrypt = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setEncrypted('');

    if (!text.trim()) {
      setError('Please enter some text to encrypt');
      return;
    }

    setLoading(true);
    try {
      const payload = { text };
      if (secret.trim()) {
        payload.secret = secret;
      }
      
      const response = await axios.post(`${API_URL}/encrypt`, payload);
      setEncrypted(response.data.encrypted);
      setSuccess(response.data.hasSecret ? 'Text encrypted successfully with secret code!' : 'Text encrypted successfully!');
      setText('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to encrypt. Please try again.');
      console.error('Encryption error:', err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(encrypted);
    setSuccess('Copied to clipboard!');
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <div className="page-container">
      <h1 className="page-title">🔐 Encrypt Your Message</h1>
      <p className="page-subtitle">Transform your text into beautiful emojis</p>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <form onSubmit={handleEncrypt}>
        <div className="form-group">
          <label htmlFor="text">Enter Text to Encrypt</label>
          <textarea
            id="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your message here... (e.g., Hello World!)"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
            <label htmlFor="secret" style={{ margin: 0 }}>🔑 Secret Code</label>
            <span style={{ 
              fontSize: '0.85rem', 
              color: '#666', 
              marginLeft: '0.5rem',
              backgroundColor: '#f0f0f0',
              padding: '0.25rem 0.75rem',
              borderRadius: '1rem',
              display: 'inline-block'
            }}>
              Optional
            </span>
          </div>
          <input
            type="password"
            id="secret"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            placeholder="Enter a secret code for extra security (leave blank to skip)"
            disabled={loading}
            style={{
              borderRadius: '8px',
              border: '2px solid #ddd',
              padding: '0.75rem',
              fontSize: '1rem',
              width: '100%',
              boxSizing: 'border-box',
              transition: 'border-color 0.3s'
            }}
          />
          <small style={{ color: '#666', marginTop: '0.5rem', display: 'block' }}>
            💡 Only those who have the same secret code can decrypt your message!
          </small>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner" style={{ display: 'inline-block', marginRight: '0.5rem' }}></span>
                Encrypting...
              </>
            ) : (
              '🔒 Encrypt Message'
            )}
          </button>
          <button 
            type="reset" 
            className="btn btn-secondary"
            onClick={() => {
              setText('');
              setSecret('');
              setEncrypted('');
              setError('');
              setSuccess('');
            }}
            disabled={loading}
          >
            Clear
          </button>
        </div>
      </form>

      {encrypted && (
        <div className="result-box">
          <div className="result-title">🎉 Your Encrypted Message:</div>
          <div className="result-text emoji-result" style={{ 
            padding: '1rem',
            backgroundColor: 'white',
            borderRadius: '8px',
            marginBottom: '1rem',
            wordBreak: 'break-all',
            fontSize: '1.5rem',
            minHeight: '60px',
            display: 'flex',
            alignItems: 'center'
          }}>
            {encrypted}
          </div>
          <button 
            onClick={copyToClipboard}
            className="btn btn-primary"
            style={{ marginBottom: '1rem' }}
          >
            📋 Copy to Clipboard
          </button>
          {secret && (
            <div style={{ 
              padding: '1rem', 
              backgroundColor: '#fff3cd', 
              borderLeft: '4px solid #ffc107',
              borderRadius: '4px',
              marginTop: '1rem'
            }}>
              🔑 <strong>Note:</strong> Share this emoji sequence AND your secret code separately for secure communication!
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Encrypt;
