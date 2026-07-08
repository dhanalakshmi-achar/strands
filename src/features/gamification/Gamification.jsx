import React from 'react';
import { Award, Zap, Star, Trophy } from 'lucide-react';
import './Gamification.css';

export default function Gamification() {
  return (
    <div className="gamification-surface">
      <div className="gamification-header">
        <div className="badge-meta">
          <Award size={16} />
          <span>Follicle Milestones</span>
        </div>
        <h2>Your Rewards Ledger</h2>
      </div>

      <div className="perks-grid">
        {/* Idea #3: Glow-on-hover luxury achievement asset */}
        <div className="achievement-tile glow-on-hover">
          <div className="icon-cradle">
            <Trophy size={22} />
          </div>
          <div className="tile-body">
            <h3>Scalp Sanctuary</h3>
            <p>Unlocked for a 14-day flawless routine execution.</p>
            <div className="progress-track-wrapper">
              <div className="progress-bar-fill" style={{ width: '100%' }}></div>
            </div>
          </div>
        </div>

        <div className="achievement-tile glow-on-hover">
          <div className="icon-cradle">
            <Zap size={22} />
          </div>
          <div className="tile-body">
            <h3>Density Alchemist</h3>
            <p>Scan your scalp 3 times to analyze cellular shifting metrics.</p>
            <div className="progress-track-wrapper">
              <div className="progress-bar-fill" style={{ width: '66%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
