import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
//import './App.css';

// Import layout components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import AppRoutes from './routes/AppRoutes';

/**
 * App Component
 * Main application component with routing, navigation, and layout
 * Manages mobile menu state and coordinate navigation components
 */
function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuClose = () => {
    setIsMenuOpen(false);
  };

  return (
    <Router>
      <div className="app-container">
        {/* Top Navigation Bar */}
        <Navbar isMenuOpen={isMenuOpen} onMenuToggle={handleMenuToggle} />

        <div className="app-layout">
          {/* Side Navigation Bar */}
          <Sidebar isOpen={isMenuOpen} onClose={handleMenuClose} />

          {/* Main Content Area with Routes */}
          <main className="main-content">
            <AppRoutes />
          </main>
        </div>

        {/* Footer */}
        <footer className="footer">
          <p>&copy; 2026 InvoicePro. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
