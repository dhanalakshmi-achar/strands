import React from 'react';
import { Outlet } from 'react-router-dom'; // ◄ 1. MUST IMPORT OUTLET
import './Layout.css'; 

export default function AuthLayout() {
  return (
    <div className="auth-fullscreen-shell" style={{ backgroundColor: '#FFF5E1', minHeight: '100vh' }}>
      {/* Optional luxury design framing element */}
      <div className="auth-brand-accent-bar" style={{ height: '4px', backgroundColor: '#4B2E2E' }} />
      
      <main className="auth-centered-workspace-box">
        {/* ◄ 2. INJECT OUTLET HERE. This acts as the window where SignIn or SignUp appears! */}
        <Outlet /> 
      </main>
    </div>
  );
}
 