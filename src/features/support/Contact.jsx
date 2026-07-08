import React from 'react';
import { HelpCircle, Mail, MessageSquare } from 'lucide-react';
import './Support.css';

export default function Contact() {
  return (
    <div className="support-surface">
      <div className="support-layout-grid">
        <div className="concierge-meta-block">
          <h2>Strands Support Concierge</h2>
          <p>Encountering tracking bugs or calibration issues? Reach out directly to our engineering desk.</p>
          
          <div className="support-channels-list">
            <div className="channel-row">
              <Mail size={18} />
            </div>
          </div>
        </div>

        <div className="support-ticket-panel">
          <form className="ticket-form" onSubmit={(e) => e.preventDefault()}>
            <div className="field-group">
              <input type="text" placeholder="Your Name" className="support-input" />
            </div>
            <div className="field-group">
              <textarea placeholder="Describe the configuration variance..." className="support-textarea" />
            </div>
            <button type="submit" className="submit-ticket-btn">Dispatch Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}
