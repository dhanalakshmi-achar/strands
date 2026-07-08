import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function ProtectedRoute() {
  const { user, loading } = useContext(AuthContext);

  // 1. If context layers are still fetching user tokens from Supabase, hold the screen
  if (loading) {
    return (
      <div style={{ backgroundColor: '#FFF5E1', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignSelf: 'center', paddingTop: '200px' }}>
        <p style={{ color: '#4B2E2E', fontFamily: 'Georgia, serif', letterSpacing: '1px' }}>
          Verifying credentials profile...
        </p>
      </div>
    );
  }

  // 2. If no user is logged in, intercept and force redirect them to your SignIn portal
  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  // 3. If authenticated, unlock and display the child routes via the Outlet window
  return <Outlet />;
}
