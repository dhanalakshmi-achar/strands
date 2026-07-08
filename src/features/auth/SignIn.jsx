import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import Button from '../../components/Button'; // Maps cleanly to your exact components path
import './Auth.css';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { signInUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      // Fires the secure login routing built into your global AuthContext layer
      await signInUser(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid validation credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-view-wrapper">
      <div className="angled-isometric-stack">
        
        {/* Underlay Card: Privacy & Terms Conditionals */}
        <div className="angled-card framework-card privacy-card">
          <div className="card-decor-line"></div>
          <h3>Security & Trust</h3>
          <p className="privacy-text-snippet">
            Your hair scans, diagnostic images, and diary uploads are protected via full bio-metric standard ledger encryptions. We never resell hair parameters data.
          </p>
          <div className="legal-links-row">
            <span>Privacy Policy</span>
            <span className="dot-divider">•</span>
            <span>Terms of Use</span>
          </div>
        </div>

        {/* Foreground Primary Interaction Card: Sign In form */}
        <div className="angled-card framework-card foreground-interactive-card">
          <div className="auth-header-block">
            <h2>Welcome to Strands</h2>
            <p>Access your bio-algorithmic hair hub</p>
          </div>

          {error && <div className="auth-error-alert">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-action-form">
            <div className="input-group">
              <label>Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="name@domain.com"
                required 
                disabled={loading}
              />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="••••••••"
                required 
                disabled={loading}
              />
            </div>
            
            {/* Form action submission driver triggering your atomized button layout styling */}
            <div className="auth-submit-row">
              <Button 
                text={loading ? "Verifying..." : "Enter Hub"} 
                type="submit" 
                variant="primary" 
                disabled={loading}
              />
            </div>
          </form>

          {/* 🚀 FIXED ROUTER LINK: Directs users cleanly to your SignUp page as declared in App.jsx */}
       
<div className="auth-navigation-footer">
  <p>New to Strands? <Link to="/signup">Create Profile</Link></p>
</div>

        </div>

      </div>
    </div>
  );
}
