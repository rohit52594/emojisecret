import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="page-container">
      <div className="hero-section">
        <div className="hero-text">
          <h1>Welcome to EmojiSecret</h1>
          <p>Transform your messages into mysterious emojis and decrypt them back!</p>
          <p>Secure, fun, and completely interactive encryption at your fingertips.</p>
          <div>
            <Link to="/encrypt" className="btn btn-primary">Start Encrypting →</Link>
          </div>
        </div>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <div className="feature-icon">🔐</div>
          <h3>Encrypt Messages</h3>
          <p>Convert your text into beautiful emoji sequences instantly.</p>
          <Link to="/encrypt" className="btn btn-primary" style={{marginTop: '1rem'}}>Encrypt Now</Link>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🔓</div>
          <h3>Decrypt Emojis</h3>
          <p>Paste emojis and get your original message back with one click.</p>
          <Link to="/decrypt" className="btn btn-primary" style={{marginTop: '1rem'}}>Decrypt Now</Link>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📝</div>
          <h3>View Messages</h3>
          <p>Keep track of all your encrypted and decrypted messages in one place.</p>
          <Link to="/messages" className="btn btn-primary" style={{marginTop: '1rem'}}>View All</Link>
        </div>

        <div className="feature-card">
          <div className="feature-icon">💬</div>
          <h3>Get in Touch</h3>
          <p>Have questions or feedback? We'd love to hear from you!</p>
          <Link to="/contact" className="btn btn-primary" style={{marginTop: '1rem'}}>Contact Us</Link>
        </div>

        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Fast & Secure</h3>
          <p>Real-time encryption and decryption with no data storage on client.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🎉</div>
          <h3>User Friendly</h3>
          <p>Simple interface designed for everyone to enjoy emoji encryption.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
