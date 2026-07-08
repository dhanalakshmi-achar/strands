import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import Button from '../../components/Button';
import './Auth.css';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { signUpUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      await signUpUser(email, password);
      navigate('/quiz'); // Route straight into hair diagnostic onboarding
    } catch (err) {
      setError(err.message || 'Error executing initialization process.');
    }
  };

  return (
    <div className="auth-view-wrapper">
      <div className="angled-isometric-stack">
        
        {/* Underlay Card */}
        <div className="angled-card framework-card privacy-card signup-underlay">
          <div className="card-decor-line"></div>
          <h3>The Strands Journey</h3>
          <p className="privacy-text-snippet">
            Get personalized matching metrics across verified luxury scalp treatment bases instantly upon finishing calibration sequence.
          </p>
        </div>

        {/* Foreground Primary Sign Up Interaction Card */}
        <div className="angled-card framework-card foreground-interactive-card">
          <div className="auth-header-block">
            <h2>Begin Calibration</h2>
            <p>Create your custom biological profile</p>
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
              />
            </div>
            <div className="input-group">
              <label>Create Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="••••••••"
                required 
              />
            </div>
            <div className="input-group">
              <label>Confirm Password</label>
              <input 
                type="password" 
                value={confirmPassword} 
                onChange={(e) => setConfirmPassword(e.target.value)} 
                placeholder="••••••••"
                required 
              />
            </div>
            
            <div className="auth-submit-row">
              <Button text="Initialize Profile" type="submit" variant="primary" />
            </div>
          </form>

          <div className="auth-navigation-footer">
            <p>Already registered? <Link to="/signin">Sign In</Link></p>
          </div>
        </div>

      </div>
    </div>
  );
}
