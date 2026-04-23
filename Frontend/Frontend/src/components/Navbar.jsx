import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [active, setActive] = useState(false);

  return (
    <nav className="frontend-navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">VIGASI<span>.ai</span></Link>
        
        <div className={`nav-links ${active ? 'open' : ''}`}>
          <Link to="/" onClick={() => setActive(false)}>Home</Link>
          <Link to="/jobs" onClick={() => setActive(false)}>Jobs</Link>
          <Link to="/careers" onClick={() => setActive(false)}>Careers</Link>
          <Link to="/contact" onClick={() => setActive(false)}>Contact</Link>
          {/* External link to jump to the Backend Admin Panel */}
          <a href="http://localhost:5000/admin-panel" className="admin-portal-link">Admin Portal</a>
        </div>

        <div className="hamburger" onClick={() => setActive(!active)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;