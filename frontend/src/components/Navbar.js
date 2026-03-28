import React from 'react';
import '../styles/Navbar.css';

/**
 * Navbar Component
 * Top navigation bar with logo and mobile menu toggle
 * @param {boolean} isMenuOpen - State indicating if mobile sidebar is open
 * @param {function} onMenuToggle - Callback function to toggle mobile menu
 */
function Navbar({ isMenuOpen, onMenuToggle }) {
  return (
    <header className="navbar">
      <div className="navbar-content">
        <div className="navbar-logo">
          <h1 className="logo">InvoicePro</h1>
        </div>
        <button 
          className="navbar-toggle"
          onClick={onMenuToggle}
          aria-label="Toggle menu"
          title="Toggle sidebar menu"
        >
          ☰
        </button>
      </div>
    </header>
  );
}

export default Navbar;
