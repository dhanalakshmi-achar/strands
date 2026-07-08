import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { supabase } from '../../store/supabaseClient'; // ◄ Imported for direct profile sync triggers
import { User, Check, X, Edit3, Loader2 } from 'lucide-react';
import Menu from './Menu';
import './Profile.css';

export default function Profile() {
  const { user } = useContext(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Interactive editing micro-states
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState('');
  const [syncing, setSyncing] = useState(false);

  // Loading barrier fallback framework safety fence
  if (!user) {
    return (
      <div className="profile-container-view processing-shimmer">
        <p style={{ color: '#4B2E2E', fontFamily: 'Georgia, serif', textAlign: 'center', margin: '100px auto' }}>
          Loading profile parameters matrix...
        </p>
      </div>
    );
  }

  const detectedUserName = user.user_metadata?.full_name || user.email.split('@')[0];

  // Instantiates editing parameters locally on toggle click
  const enterEditingMode = () => {
    setNewName(detectedUserName);
    setIsEditing(true);
  };

  // Safe programmatic state reset routine
  const cancelEditingMode = () => {
    setIsEditing(false);
    setNewName('');
  };

  // Modern async transaction function to rewrite profile identities inside Supabase Auth
  const handleSaveNameSubmit = async (e) => {
    e.preventDefault();
    if (!newName.trim() || newName === detectedUserName) {
      return cancelEditingMode();
    }

    setSyncing(true);
    try {
      // Fires the secure account parameter mutation query matching your table schema context [1]
      const { data, error } = await supabase.auth.updateUser({
        data: { full_name: newName.trim() }
      });

      if (error) throw error;
      
      console.log("Profile identity updated successfully across ledger:", data.user.user_metadata.full_name);
      setIsEditing(false);
    } catch (error) {
      console.error("Identity synchronization execution error:", error.message);
      alert(`Could not sync updated parameters: ${error.message}`);
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="profile-container-view">
      {/* Local contextual action header bar */}
      <div className="profile-dashboard-topbar">
        <button 
          className="profile-menu-trigger-btn"
          onClick={() => setIsMenuOpen(true)}
        >
          ☰ System Workspace Menu
        </button>
        <span className="profile-session-badge">Secure Console</span>
      </div>

      {/* Side-Sheet Menu Portal Layer */}
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Main Profile Showcase Card Frame */}
      <div className="profile-card-surface">
        <div className="profile-avatar-hexagon">
          <span>{detectedUserName.substring(0, 2).toUpperCase()}</span>
        </div>
        
        {/* INTERACTIVE IDENTITY ASSIGNMENT WORKSPACE */}
        <div className="profile-name-interactive-cluster" style={{ position: 'relative', margin: '16px 0 4px 0' }}>
          {isEditing ? (
            <form onSubmit={handleSaveNameSubmit} className="profile-name-edit-inline-form">
              <input 
                type="text"
                required
                maxLength={40}
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="profile-inline-text-input"
                disabled={syncing}
                autoFocus
              />
              <div className="profile-inline-action-button-group">
                <button type="submit" className="inline-action-btn check-save" disabled={syncing} title="Save changes">
                  {syncing ? <Loader2 size={14} className="spin-animate" /> : <Check size={14} />}
                </button>
                <button type="button" onClick={cancelEditingMode} className="inline-action-btn x-cancel" disabled={syncing} title="Cancel">
                  <X size={14} />
                </button>
              </div>
            </form>
          ) : (
            <div className="profile-name-display-wrapper">
              <h2 className="profile-display-name" style={{ display: 'inline-block', margin: 0 }}>
                {detectedUserName}
              </h2>
              <button 
                onClick={enterEditingMode} 
                className="profile-inline-edit-trigger"
                title="Edit Identification Title"
              >
                <Edit3 size={14} />
              </button>
            </div>
          )}
        </div>

        <span className="profile-display-role">{user.email}</span>
        
        <p className="profile-display-bio">
          Analyzing interactive 3D matrix strand dynamics and structural cuticle parameter variances via global Groq AI node arrays.
        </p>
        
        <div className="profile-analytics-grid">
          <div className="profile-stat-box">
            <span className="stat-value">5</span>
            <span className="stat-label">Layers Inspected</span>
          </div>
          <div className="profile-stat-box">
            <span className="stat-value">Active</span>
            <span className="stat-label">360° Spin Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
