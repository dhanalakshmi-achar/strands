import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar'; // ◄ Imports your optimized navbar component
import './Layout.css';

export default function MainLayout() {
  return (
    <div className="desktop-app-shell">
      {/* Dynamic, responsive component with Logo, Cart tracking, and Auth logic */}
      <Navbar /> 

      {/* Primary Responsive View Workspace Area where router views are injected */}
      <main className="fluid-page-workspace">
        <Outlet /> 
      </main>
    </div>
  );
}
 