import React, { useState } from 'react';
import { Camera, ArrowRight, Check, Droplets, Sparkles, Heart, Activity } from 'lucide-react';
import './HairDiary.css';

export default function HairDiary() {
  const [selectedFeeling, setSelectedFeeling] = useState('good');
  const [noteText, setNoteText] = useState('Did onion + curry leaf oil massage. Roots feel nourished.');
  const [activeElixir, setActiveElixir] = useState('onion');
  const [waterCount, setWaterCount] = useState(4);
  const [formCoords, setFormCoords] = useState({ x: 0, y: 0 });

  // Idea #8: Mouse-Tracking Spotlight effect for the luxury editor card
  const handleSpotlightMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setFormCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const calendarDays = [
    { label: 'M', num: '1', status: 'checked' },
    { label: 'T', num: '2', status: 'checked' },
    { label: 'W', num: '3', status: 'checked' },
    { label: 'T', num: '4', status: 'active' },
    { label: 'F', num: '5', status: 'idle' },
    { label: 'S', num: '6', status: 'idle' },
    { label: 'S', num: '7', status: 'idle' },
  ];

  const sentimentOptions = [
    { id: 'great', label: 'Great', icon: '✨', petMood: '🦁' },
    { id: 'good', label: 'Good', icon: '🌸', petMood: '🐱' },
    { id: 'meh', label: 'Meh', icon: '☁️', petMood: '🦥' },
    { id: 'off', label: 'Off', icon: '🌧️', petMood: '🦉' },
  ];

  const historicalLogs = [
    { day: 'MON', icon: '🥰', text: 'Coconut oil massage. Scalp felt lighter.', treatment: 'Coconut Oil' },
    { day: 'WED', icon: '🤩', text: 'Tried rice water rinse — shine boost!', treatment: 'Rice Water' },
    { day: 'FRI', icon: '💫', text: 'Dry ends, used leave-in serum.', treatment: 'Peptide Serum' },
  ];

  // Logic to determine your cute pet companion's expression dynamically!
  const currentPet = sentimentOptions.find(o => o.id === selectedFeeling) || sentimentOptions[1];

  return (
    <div className="luxury-diary-desktop-grid">
      
      {/* LEFT COLUMN: THE PRIMARY INTERACTIVE CARD DECK */}
      <div className="diary-desktop-column inputs-side">
        <div className="diary-editorial-header">
          <span className="diary-micro-week">WEEK 3</span>
          <h2>Hair Diary</h2>
          <p>A 30-second entry keeps your insights sharp.</p>
        </div>

        {/* Weekly Calendar Track Dock Bar */}
        <div className="diary-calendar-ribbon">
          {calendarDays.map((day, idx) => (
            <div key={idx} className={`calendar-day-item ${day.status}`}>
              <span className="day-name-micro">{day.label}</span>
              <div className="day-status-circle">
                {day.status === 'checked' ? (
                  <Check size={12} className="check-vector" />
                ) : (
                  <span className="day-date-number">{day.num}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 🌟 Core Editor Card containing Idea #8 Spotlight and Idea #3 Hover Glows */}
        <div 
          className="luxury-diary-form-card"
          onMouseMove={handleSpotlightMove}
        >
          {/* Spotlight mask projection layer */}
          <div 
            className="diary-spotlight-layer"
            style={{ backgroundImage: `radial-gradient(circle 220px at ${formCoords.x}px ${formCoords.y}px, rgba(247, 231, 206, 0.25), transparent 80%)` }}
          />

          <div className="diary-form-content-inner">
            <span className="form-micro-eyebrow">TODAY'S ENTRY</span>
            
            {/* CUTE ADDITION: Scalp Love Dynamic Companion */}
            <div className="cute-pet-status-banner animate-bounce-subtle">
              <span className="pet-graphic-avatar">{currentPet.petMood}</span>
              <div className="pet-bubble-text">
                <strong>Your Follicle Buddy says:</strong>
                <p>{selectedFeeling === 'great' || selectedFeeling === 'good' 
                  ? "Looking radiant today! Your moisture matrix is thriving!" 
                  : "It's okay! We'll re-balance your roots with tonight's custom elixir."}
                </p>
              </div>
            </div>

            <h3 className="form-prompt-title">How does your hair feel?</h3>

            {/* Sentiment Grid Selection Track */}
            <div className="sentiment-button-selection-grid">
              {sentimentOptions.map((opt) => {
                const isActive = selectedFeeling === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedFeeling(opt.id)}
                    className={`sentiment-luxury-pill aura-glow-hover ${isActive ? 'is-active-fill' : ''}`}
                  >
                    <span className="sentiment-pill-icon">{opt.icon}</span>
                    <span className="sentiment-pill-label">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* CUTE TREATMENT PICKER ROWS */}
            <div className="treatment-elixir-section-block">
              <h4 className="sub-parameter-heading">Applied Elixir Treatment</h4>
              <div className="elixir-buttons-row">
                {[
                  { id: 'onion', label: '🧅 Onion + Curry Leaf' },
                  { id: 'rosemary', label: '🌿 Rosemary Distillate' },
                  { id: 'argan', label: '🥥 Argan Gloss Oil' },
                  { id: 'none', label: '🚫 Clean Scalp (No Topicals)' }
                ].map((elixir) => (
                  <button
                    key={elixir.id}
                    className={`elixir-tag-btn aura-glow-hover ${activeElixir === elixir.id ? 'elixir-active' : ''}`}
                    onClick={() => setActiveElixir(elixir.id)}
                  >
                    {elixir.label}
                  </button>
                ))}
              </div>
            </div>

            {/* CUTE STRAND WATER INTENTION TRACKER */}
            <div className="water-tracker-section-block">
              <div className="water-header-meta">
                <h4 className="sub-parameter-heading">Strand Hydration Tracker</h4>
                <span className="water-count-numerical-preview">{waterCount} / 8 Cups Logged</span>
              </div>
              <div className="water-cups-row-bar">
                {[...Array(8)].map((_, i) => (
                  <button
                    key={i}
                    className={`water-drop-button-node ${i < waterCount ? 'filled-water' : ''}`}
                    onClick={() => setWaterCount(i + 1)}
                  >
                    <Droplets size={16} />
                  </button>
                ))}
              </div>
            </div>

            {/* Notes Input Area Textarea */}
            <div className="textarea-luxury-wrapper">
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Log density changes or organic routine variations..."
                className="diary-premium-textarea"
              />
            </div>

            {/* File Capture Trigger Button Anchor */}
            <button className="photo-upload-dashed-trigger aura-glow-hover">
              <Camera size={16} className="camera-trigger-icon" />
              <span>Add today's photo</span>
            </button>

            {/* Core Submit action element layout */}
            <button className="diary-save-insights-action-btn complete-btn-glow">
              <span>Save & see insights</span>
              <ArrowRight size={16} />
            </button>

          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: CHRONOLOGICAL PAST LOG TIMELINE LEDGER */}
      <div className="diary-desktop-column timeline-side">
        <div className="historical-timeline-wrapper">
          <div className="timeline-section-heading-row">
            <Activity size={16} className="pulse-icon-asset" />
            <h3>This week's structural logs</h3>
          </div>

          <div className="historical-logs-vertical-stack">
            {historicalLogs.map((log, idx) => (
              <div key={idx} className="historical-log-node-card aura-glow-hover">
                <div className="log-avatar-emblem-circle">
                  <span>{log.icon}</span>
                </div>
                <div className="log-text-payload-block">
                  <div className="log-node-meta-row">
                    <span className="log-node-day-badge">{log.day}</span>
                    <span className="log-node-treatment-pill">{log.treatment}</span>
                  </div>
                  <p className="log-node-main-description">{log.text}</p>
                </div>
                <div className="log-camera-attached-indicator-dot">
                  <Camera size={12} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
