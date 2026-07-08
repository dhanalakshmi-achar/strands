import React from 'react';
import { Sliders, Bell, Eye } from 'lucide-react';
import './Profile.css';

export default function Settings() {
  return (
    <div className="settings-surface-panel">
      <div className="panel-title-block">
        <Sliders size={20} />
        <h3>System Preferences</h3>
      </div>

      <div className="settings-toggle-stack">
        <div className="toggle-setting-row">
          <div className="toggle-label-meta">
            <strong>Real-time Follicle Reminders</strong>
            <p>Receive localized triggers to execute active treatments.</p>
          </div>
          <input type="checkbox" defaultChecked className="premium-toggle-switch" />
        </div>
      </div>
    </div>
  );
}
