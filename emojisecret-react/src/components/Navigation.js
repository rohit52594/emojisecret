import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav>
      <ul>
        <li className="logo">
          <Link to="/">🔐 EmojiSecret</Link>
        </li>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/encrypt">Encrypt</Link></li>
        <li><Link to="/decrypt">Decrypt</Link></li>
        <li><Link to="/messages">Messages</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navigation;
