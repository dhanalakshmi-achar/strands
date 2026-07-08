import React from 'react';
import './Button.css';

export default function Button({ text, type = 'button', onClick, disabled = false, variant = 'primary' }) {
  return (
    <button 
      type={type} 
      className={`interactive-glow-button ${variant}`} 
      onClick={onClick}
      disabled={disabled}
    >
      <span className="btn-text-content">{text}</span>
      <div className="glow-effect-element"></div>
    </button>
  );
}
