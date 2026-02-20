"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'light') {
      setIsDark(false);
      document.body.classList.add('light-theme');
    }

    const checkLogin = () => {
      setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true');
    };

    checkLogin();
    window.addEventListener('storage', checkLogin);
    return () => window.removeEventListener('storage', checkLogin);
  }, []);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.body.classList.remove('light-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    setIsLoggedIn(false);
  };

  return (
    <nav className="navbar glass">
      <div className="nav-content">
        <Link href="/" className="logo text-gradient">CareerPath</Link>
        <div className="nav-links">
          <Link href="/jobs">Jobs</Link>
          <Link href="/prep">Preparation</Link>
          <Link href="/dsa-sheet">DSA Sheet</Link>
          <Link href="/companies">Companies</Link>
        </div>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
            {isDark ? '☀️' : '🌙'}
          </button>
          {isLoggedIn ? (
            <div className="user-menu">
              <span className="user-icon">👤</span>
              <button className="logout-btn" onClick={handleLogout}>Logout</button>
            </div>
          ) : (
            <Link href="/auth/signin" className="btn-primary">Sign In</Link>
          )}
        </div>
      </div>
      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: var(--nav-height);
          z-index: 1000;
          display: flex;
          align-items: center;
          padding: 0 2rem;
        }
        .nav-content {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-family: 'Outfit', sans-serif;
          font-size: 1.5rem;
          font-weight: 800;
        }
        .nav-links {
          display: flex;
          gap: 2rem;
        }
        .nav-links a {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-secondary);
        }
        .nav-links a:hover {
          color: var(--primary-glow);
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        .theme-toggle {
          font-size: 1.25rem;
          background: rgba(255, 255, 255, 0.05);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--card-border);
          transition: var(--transition-smooth);
        }
        .theme-toggle:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: rotate(15deg);
        }
        .user-menu {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .user-icon {
          font-size: 1.5rem;
          background: rgba(255, 255, 255, 0.05);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--card-border);
        }
        .logout-btn {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-secondary);
          transition: var(--transition-smooth);
        }
        .logout-btn:hover {
          color: var(--accent);
        }
        .btn-primary {
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white;
          padding: 0.6rem 1.5rem;
          border-radius: 100px;
          font-weight: 600;
          font-size: 0.9rem;
          box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.3);
          transition: var(--transition-smooth);
        }
        .btn-primary:hover {
          transform: scale(1.05);
          box-shadow: 0 15px 20px -3px rgba(99, 102, 241, 0.5);
        }
      `}</style>
    </nav>
  );
}
