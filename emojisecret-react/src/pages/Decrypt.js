import React, { useState } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8723/api';

function Decrypt() {
  const [emojis, setEmojis] = useState('');
  const [secret, setSecret] = useState('');
  const [decrypted, setDecrypted] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleDecrypt = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setDecrypted('');

    if (!emojis.trim()) {
      setError('Please paste some emojis to decrypt');
      return;
    }

    setLoading(true);
    try {
      const payload = { emojis };
      if (secret) {
        payload.secret = secret;
      }
      const response = await axios.post(`${API_URL}/decrypt`, payload);
      setDecrypted(response.data.text);
      setSuccess('Emojis decrypted successfully!');
      setEmojis('');
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Failed to decrypt. Please make sure you pasted valid emojis.';
      setError(errorMsg);
      console.error('Decryption error:', err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(decrypted);
    setSuccess('Copied to clipboard!');
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <div className="page-container">
      <h1 className="page-title">🔓 Decrypt Your Emojis</h1>
      <p className="page-subtitle">Convert emojis back to your original message</p>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <form onSubmit={handleDecrypt}>
        <div className="form-group">
          <label htmlFor="emojis">Paste Encrypted Emojis</label>
          <textarea
            id="emojis"
            value={emojis}
            onChange={(e) => setEmojis(e.target.value)}
            placeholder="Paste the emoji sequence here... (e.g., 😀😁😂😃😄)"
            disabled={loading}
            style={{ fontSize: '2rem', lineHeight: '2.5' }}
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
            id="secret"
            type="password"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            placeholder="Enter the secret code if you used one during encryption"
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
            💡 Leave blank if the message was encrypted without a secret code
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
                Decrypting...
              </>
            ) : (
              '🔑 Decrypt Message'
            )}
          </button>
          <button 
            type="reset" 
            className="btn btn-secondary"
            onClick={() => {
              setEmojis('');
              setDecrypted('');
              setError('');
              setSuccess('');
            }}
            disabled={loading}
          >
            Clear
          </button>
        </div>
      </form>

      {decrypted && (
        <div className="result-box">
          <div className="result-title">✨ Your Decrypted Message:</div>
          <div className="result-text" style={{ 
            padding: '1rem',
            backgroundColor: 'white',
            borderRadius: '8px',
            border: '1px solid #ddd',
            fontSize: '1.1rem',
            wordBreak: 'break-all'
          }}>
            {decrypted}
          </div>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
            <button className="btn btn-primary" onClick={copyToClipboard}>
              📋 Copy Text
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Decrypt;
