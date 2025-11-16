import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Encrypt from './pages/Encrypt';
import Decrypt from './pages/Decrypt';
import Contact from './pages/Contact';
import Messages from './pages/Messages';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/encrypt" element={<Encrypt />} />
            <Route path="/decrypt" element={<Decrypt />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <p>&copy; 2024 EmojiSecret. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
