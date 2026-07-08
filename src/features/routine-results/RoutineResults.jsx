import React from 'react';
import { CalendarRange, Sunrise, Sunset } from 'lucide-react';
import './RoutineResults.css';

export default function RoutineResults() {
  return (
    <div className="routine-surface">
      <div className="routine-header-block">
        <h2>Your Synthesis Routine</h2>
        <p>Dynamically re-balancing based on historical ledger entries.</p>
      </div>

      <div className="diurnal-routine-split">
        <div className="routine-phase-card">
          <div className="phase-title">
            <Sunrise size={20} />
            <h3>AM Activation Sequencing</h3>
          </div>
          <ul className="step-listing">
            <li>
              <strong>01 / Scalp Mist Ingress</strong>
              <p>Apply 4 drops to dry margins to anchor root moisture patterns.</p>
            </li>
          </ul>
        </div>

        <div className="routine-phase-card">
          <div className="phase-title">
            <Sunset size={20} />
            <h3>PM Occlusion Sealing</h3>
          </div>
          <ul className="step-listing">
            <li>
              <strong>01 / Peptide Lipid Coat</strong>
              <p>Massage gently over crown areas to guard follicles during rest state.</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
