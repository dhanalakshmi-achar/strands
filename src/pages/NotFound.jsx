import React from 'react';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>404</h1>
      <p style={{ opacity: 0.7, marginBottom: '2rem' }}>The requested diagnostic workspace node does not exist.</p>
      <a href="/" style={{ color: 'var(--espresso-brown)', fontWeight: '700' }}>Return to Command Center</a>
    </div>
  );
}
