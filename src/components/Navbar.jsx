import React, { useContext, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Sparkles, User, LogOut, Menu, X, Home, Maximize2, BookOpen } from 'lucide-react';
import logoImg from '../assets/strands.png'; 
import './Navbar.css';

export default function Navbar() {
  const { user, signOutUser } = useContext(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleSignOutAction = async () => {
    try {
      closeMenu();
      await signOutUser(); 
      navigate('/signin');  
    } catch (error) {
      console.error("Sign-out redirect operation failed:", error.message);
    }
  };

  return (
    <header className="global-navbar">
      <div className="navbar-inner">
        {/* LEFT SECTION: Highly Aesthetic Unified Logo-Typo Cluster */}
        <div className="logo-container">
          <Link to="/" className="logo-link" onClick={closeMenu}>
            <div className="logo-wrapper">
              <img src={logoImg} alt="Strands Logo" className="navbar-logo-img" />
              <span className="logo-text">STRANDS</span>
            </div>
          </Link>
        </div>

        {/* MOBILE HAMBURGER BUTTON */}
        <button 
          className="mobile-menu-toggle" 
          onClick={toggleMenu} 
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* MIDDLE SECTION: Core Navigation Items */}
        <nav className={`navbar-navigation ${isMenuOpen ? 'mobile-open' : ''}`}>
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
            onClick={closeMenu}
          >
            <Home size={16} className="nav-icon" />
            <span>Home</span>
          </NavLink>
          <NavLink 
            to="/scan" 
            className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
            onClick={closeMenu}
          >
            <Maximize2 size={16} className="nav-icon" />
            <span>AI Scan</span>
          </NavLink>
          <NavLink 
            to="/diary" 
            className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
            onClick={closeMenu}
          >
            <BookOpen size={16} className="nav-icon" />
            <span>Hair Diary</span>
          </NavLink>
          <NavLink 
            to="/ai-hub" 
            className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
            onClick={closeMenu}
          >
            <Sparkles size={16} className="nav-icon" />
            <span>AI Hub</span>
          </NavLink>

          {/* Authentication inside mobile menu view */}
          <div className="mobile-only-actions">
            {user ? (
              <div className="profile-action-group-mobile">
                <Link to="/profile" className="profile-badge" onClick={closeMenu}>
                  <User size={16} />
                  <span className="user-email-display">{user.email}</span>
                </Link>
                <button onClick={handleSignOutAction} className="nav-logout-btn">
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <Link to="/signin" className="navbar-auth-cta" onClick={closeMenu}>
                Sign In
              </Link>
            )}
          </div>
        </nav>

        {/* RIGHT SECTION: Desktop Authentication Control Block */}
        <div className="navbar-actions desktop-only">
          {user ? (
            <div className="profile-action-group">
              <Link to="/profile" className="profile-badge">
                <User size={16} />
                <span className="user-email-display">Profile Matrix</span>
              </Link>
              <button onClick={handleSignOutAction} className="nav-logout-btn" title="Sign Out">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link to="/signin" className="navbar-auth-cta">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
