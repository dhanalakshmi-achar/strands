import React from 'react';
import { NavLink } from 'react-router-dom';
import './Profile.css';

export default function Menu({ isOpen, onClose }) {
  if (!isOpen) return null;

  // Exhaustive mapping of all routing features present in your project directory
  const navigationLinks = [
    { name: "🏠 Home Base", path: "/" },
    { name: "📊 Master Dashboard", path: "/dashboard" },
    { name: "🔬 3D AI Strand Hub", path: "/ai-hub" },
    { name: "📸 AI Hair Scanner", path: "/scan" },
    { name: "📝 Daily Hair Diary", path: "/diary" },
    { name: "🧬 Hair Property Quiz", path: "/quiz" },
    { name: "📋 Routines & Results", path: "/routine" },
    { name: "🎮 Achievements & Gamification", path: "/gamification" },
    { name: "🛒 Formulations Shop", path: "/shop" },
    { name: "ℹ️ About the Lab", path: "/about" },
    { name: "✉️ Help & Support", path: "/settings" }
  ];

  return (
    <div className="menu-overlay-shroud" onClick={onClose}>
      <div className="menu-side-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="menu-sheet-header">
          <h3 className="menu-sheet-title">Strands Workspace</h3>
          <button className="menu-sheet-close" onClick={onClose} aria-label="Close menu">
            &times;
          </button>
        </div>
        
        <nav className="menu-nav-links-stack">
          {navigationLinks.map((link, index) => (
            <NavLink 
              key={index} 
              to={link.path} 
              className={({ isActive }) => `menu-nav-item-link ${isActive ? 'active-route' : ''}`}
              onClick={onClose}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
