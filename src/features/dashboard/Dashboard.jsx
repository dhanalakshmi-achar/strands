import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext'; // ◄ 1. IMPORTED GLOBAL AUTHENTICATION STATE CONTEXT
import { ChevronRight, Award, Settings, Bell, Sparkles } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  const { user, signOutUser } = useContext(AuthContext); // ◄ 2. EXTRACTED AUTHENTICATING CONTEXT WRAPPERS
  const navigate = useNavigate(); // ◄ 3. INSTANTIATED PROGRAMMATIC REDIRECT HOOKS

  const [reminders, setReminders] = useState(true);
  const [spotlightCoords, setSpotlightCoords] = useState({ x: 0, y: 0 });

  // Mouse-tracking spotlight calculations
  const handleSpotlightMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlightCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // ◄ 4. ADDED MISSING ASYNC SIGN-OUT ROUTINE INTERCEPTOR
  const handleSignOut = async () => {
    try {
      await signOutUser(); // Triggers your secure global token destruction block
      navigate('/about');  // Programmatically routes the logged-out guest to your About page
    } catch (error) {
      console.error("Sign-out process execution fault:", error.message);
    }
  };

  // Loading barrier fallback framework safety fence
  if (!user) {
    return (
      <div style={{ backgroundColor: '#FFF5E1', minHeight: '100vh', display: 'flex', justifyContent: 'center', paddingTop: '200px' }}>
        <p style={{ color: '#4B2E2E', fontFamily: 'Georgia, serif', letterSpacing: '1px' }}>
          Loading profile parameters matrix...
        </p>
      </div>
    );
  }

  // ◄ 5. DYNAMIC FIELD EXTRACTORS MATCHING THE AUTHENTICATED ACCOUNT PROFILE DATA
  const detectedUserEmail = user.email;
  const detectedUserName = user.user_metadata?.full_name || user.email.split('@')[0];
  const detectedInitials = detectedUserName.substring(0, 2).toUpperCase();

  return (
    <div className="luxury-dashboard-container">
      
      {/* LEFT COLUMN: Profile Hero + Progress Metrics */}
      <div className="dashboard-column left-panel-stack">
        
        {/* Premium Profile Hero Card */}
        <div className="aesthetic-user-hero">
          <div className="hero-mesh-overlay" />
          <div className="hero-content-alignment">
            {/* Dynamically renders initials matrix badge */}
            <div className="profile-avatar-capsule">{detectedInitials}</div>
            <span className="guest-tier-badge">{detectedUserEmail}</span>
            {/* Renders real authenticated login identifier name */}
            <h2>{detectedUserName}</h2>
            <p>A biological ritual engineered<br/> for every unique strand loop.</p>
          </div>

          <div className="floating-hair-type-tag">
            <span className="tag-label-main">Straight</span>
            <span className="tag-label-micro">STRAND TYPE</span>
          </div>
        </div>

        {/* Mouse-Tracking Spotlight Insight Box */}
        <div 
          className="spotlight-insight-card" 
          onMouseMove={handleSpotlightMove}
        >
          <div 
            className="radial-glow-layer"
            style={{ 
              backgroundImage: `radial-gradient(circle 160px at ${spotlightCoords.x}px ${spotlightCoords.y}px, rgba(247, 231, 206, 0.28), transparent 80%)` 
            }}
          />
          <div className="card-payload-content">
            <div className="payload-header">
              <Sparkles size={16} className="luxury-gold-icon" />
              <span>Bio-Synthesis Engine Status</span>
            </div>
            <h3>Routine Sync Efficacy</h3>
            <p>Hover your cursor over this card to watch the luxury champagne focus mesh track your path live. Current routine synchronization operates at 94% optimal parameters.</p>
          </div>
        </div>

        {/* Badges Panel */}
        <div className="aesthetic-dashboard-panel">
          <div className="panel-editorial-header">
            <Award size={16} />
            <h3>Earned Achievement Milestones</h3>
          </div>
          <div className="badges-horizontal-flex-grid">
            <div className="badge-milestone-node active-earned">
              <div className="badge-disc-frame">✨</div>
              <span>Welcome Matrix</span>
            </div>
            <div className="badge-milestone-node locked-state">
              <div className="badge-disc-frame">🔒</div>
              <span>7 Day Streak</span>
            </div>
            <div className="badge-milestone-node locked-state">
              <div className="badge-disc-frame">🔒</div>
              <span>Consistent Tracker</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Settings & Preferences */}
      <div className="dashboard-column right-panel-stack">
        <div className="aesthetic-dashboard-panel settings-panel-height">
          <div className="panel-editorial-header">
            <Settings size={16} />
            <h3>System Settings & Architecture</h3>
          </div>

          <div className="settings-rows-editorial-list">
            
            <div className="luxury-setting-item-row">
              <div className="row-left-content">
                <span className="item-icon-emblem">💆‍♀️</span>
                <div className="item-text-stack">
                  <strong>Hair Architecture Mapping</strong>
                  <p>Adjust current structural diagnostic matrix values manually.</p>
                </div>
              </div>
              <div className="row-right-actions">
                <span className="value-status-preview">Straight</span>
                <ChevronRight size={16} className="chevron-navigation-arrow" />
              </div>
            </div>

            <div className="luxury-setting-item-row">
              <div className="row-left-content">
                <span className="item-icon-emblem">🏆</span>
                <div className="item-text-stack">
                  <strong>Streaks & Rewards Vault</strong>
                  <p>Review comprehensive historical bio-tracking consistency ledger points.</p>
                </div>
              </div>
              <div className="row-right-actions">
                <ChevronRight size={16} className="chevron-navigation-arrow" />
              </div>
            </div>

            {/* Interactive Row with Toggle */}
            <div className="luxury-setting-item-row glow-trigger-row">
              <div className="row-left-content">
                <span className="item-icon-emblem"><Bell size={16} strokeWidth={2.5} /></span>
                <div className="item-text-stack">
                  <strong>Automated Ritual Reminders</strong>
                  <p>Receive localized system triggers to execute active treatments on schedule.</p>
                </div>
              </div>
              <div className="row-right-actions">
                <label className="premium-switch-wrapper">
                  <input 
                    type="checkbox" 
                    checked={reminders} 
                    onChange={() => setReminders(!reminders)} 
                    className="premium-checkbox-toggle-switch"
                  />
                  <span className="switch-slider-track" />
                </label>
              </div>
            </div>

          </div>

          {/* Connected Sign Out Button Component Trigger */}
          <button onClick={handleSignOut} className="premium-signout-action-button">
            <span className="action-btn-label-text">Sign out of Strands Hub</span>
            <div className="interactive-btn-glow-fill" />
          </button>
          
        </div>
      </div>

    </div>
  );
}
