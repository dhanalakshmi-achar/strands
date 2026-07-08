import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="global-footer">
      <div className="footer-inner">
        {/* LEFT COLUMN: Premium High-End Branding Slot */}
        <div className="footer-branding">
          <h3 className="footer-brand-title">STRANDS</h3>
          <p className="footer-brand-tagline">
          LUXURY THAT UNDERSTANDS
          </p>
        </div>

        {/* RIGHT COLUMNS: Comprehensive System Navigation Hub */}
        <div className="footer-links-group">
          
          {/* Column 1: Core AI & Assessment Ecosystem */}
          <div className="footer-col">
            <h4>Ecosystem</h4>
            <Link to="/ai-hub">AI Hub</Link>
            <Link to="/scan">AI Hair Scan</Link>
            <Link to="/quiz">Hair Quiz</Link>
            <Link to="/routine">Routine Results</Link>
          </div>

          {/* Column 2: Internal Tracker & Commercial Utilities */}
          <div className="footer-col">
            <h4>Workspace</h4>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/diary">Hair Diary</Link>
            <Link to="/shop">Shop Formulations</Link>
            <Link to="/gamification">Milestone Rewards</Link>
          </div>

          {/* Column 3: Profile Authentication Context Matrices */}
          <div className="footer-col">
            <h4>Account</h4>
            <Link to="/profile">Profile Matrix</Link>
            <Link to="/settings">System Settings</Link>
            <Link to="/signin">Sign In Portal</Link>
            <Link to="/signup">Create Profile</Link>
          </div>

          {/* Column 4: Public Marketing & Informational Views */}
          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About Labs</Link>
            <Link to="/support">Support Desk</Link>
            <Link to="/about">Privacy Policy</Link>
            <Link to="/about">Terms of Service</Link>
          </div>

        </div>
      </div>

      {/* LOWER BASEBAR: Intellectual Property Rights & Wellness Disclaimer */}
      <div className="footer-bottom">
        <p className="footer-copyright-text">
          &copy; {new Date().getFullYear()} Strands. Crafted for absolute cellular wellness.
        </p>
      </div>
    </footer>
  );
}
