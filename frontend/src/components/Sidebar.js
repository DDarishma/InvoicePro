import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Sidebar.css';

/**
 * Sidebar Component
 * Side navigation menu with links to main pages
 * @param {boolean} isOpen - State indicating if sidebar is open
 * @param {function} onClose - Callback function to close sidebar on link click
 */
function Sidebar({ isOpen, onClose }) {
  const navItems = [
    { path: '/', label: '📊 Dashboard' },
    { path: '/clients', label: '👥 Clients' },
    { path: '/invoices', label: '📄 Invoices' },
    { path: '/invoices/create', label: '➕ Create Invoice' },
    { path: '/reminders', label: '🔔 Reminders' },
  ];

  return (
    <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
      <ul className="nav-list">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link 
              to={item.path} 
              className="nav-link"
              onClick={onClose}
              title={item.label}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Sidebar;
