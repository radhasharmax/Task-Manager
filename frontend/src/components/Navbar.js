import React from 'react';
import './Navbar.css';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = React.useState(
    localStorage.getItem('darkMode') === 'true'
  );

  const handleToggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem('darkMode', newMode);
    document.documentElement.style.backgroundColor = newMode ? '#1a1a1a' : '#f5f5f5';
    document.documentElement.style.color = newMode ? '#fff' : '#333';
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className={`navbar ${isDarkMode ? 'dark' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-brand">
          <img src="/logo.svg" alt="Task Manager Logo" className="navbar-logo" />
          <h1>Task Manager</h1>
        </div>
        <div className="navbar-actions">
          {user && (
            <>
              <span className="user-name">Hello, {user.name}</span>
              <button className="btn-dark-mode" onClick={handleToggleDarkMode}>
                {isDarkMode ? '☀️' : '🌙'}
              </button>
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
