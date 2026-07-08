import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Quote } from 'lucide-react';
import './Home.css';

// 1. IMPORT YOUR LOCAL ASSETS HERE
// (Change file extensions like .png, .svg, or .jpg to match your actual asset files)
import labIllustration from '../assets/hair-coily.jpg';
import botanicalIllustration from '../assets/hair-color.jpg';
import strandIllustration from '../assets/images/hair-straight.png';

export default function Home() {
  const [peeled, setPeeled] = useState({ s1: false, s2: false, s3: false, s4: false });
  const [isAnimating, setIsAnimating] = useState(false);

  const [reviewStack, setReviewStack] = useState([
    { 
      id: 1,
      quote: "The localized tracking diary completely re-balanced my dry scalp cycle within three structural applications.", 
      author: "Evelyn R.",
      badge: "Porosity Balance Match",
      bg: "#fff0c3",
      text: "#4B2E2E"
    },
    { 
      id: 2,
      quote: "The AI hair scanner matches raw organic botanical oils to low-porosity fibers with pure scientific precision.", 
      author: "Julian K.",
      badge: "Follicle Core Precision",
      bg: "#ffdc82",
      text: "#4B2E2E"
    },
    { 
      id: 3,
      quote: "I stopped guessing. My personalized peptide optimization matrix completely salvaged my damaged crown rows.", 
      author: "Sophia V.",
      badge: "98% Cortical Recovery",
      bg: "#ffd080",
      text: "#4B2E2E"
    },
    { 
      id: 4,
      quote: "Transitioning to data-driven hair mapping completely transformed my wave definition pattern. No more frizz.", 
      author: "Marcus E.",
      badge: "Type 2B Wave Realignment",
      bg: "#FAF3E0",
      text: "#4B2E2E"
    },
    { 
      id: 5,
      quote: "The deep-learning lipid analysis caught my crown hydration deficit before breakage even started.", 
      author: "Elena K.",
      badge: "Preventative Sebum Sync",
      bg: "#ffdcad",
      text: "#4B2E2E"
    }
  ]);

  const triggerPeel = (key) => {
    setPeeled(prev => ({ ...prev, [key]: true }));
  };

  const handleNextCardShift = () => {
    if (reviewStack.length < 2 || isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setReviewStack((prev) => {
        const updated = [...prev];
        const topCard = updated.shift();
        updated.push(topCard);
        return updated;
      });
      setIsAnimating(false);
    }, 450);
  };

  return (
    <div className="landing-surface">
      
      {/* 4 STACKED CORNER STICKERS */}
      <div className="sticker-stack-wrapper">
        {!peeled.s4 && (
          <div className={`luxury-sticker-peel stick-layer-4 ${peeled.s3 ? 'state-peeled' : ''}`} onClick={() => triggerPeel('s3')} title="Click to remove">
            <span className="sticker-content-text">✨ NO MORE HAIR PROBLEMS</span>
            <div className="sticker-peel-underlay"></div>
          </div>
        )}
        {!peeled.s3 && (
          <div className={`luxury-sticker-peel stick-layer-3 ${peeled.s2 ? 'state-peeled' : ''}`} onClick={() => triggerPeel('s2')} title="Click to remove">
            <span className="sticker-content-text">🔬 SECURE SCALP SCAN COMPLETE</span>
            <div className="sticker-peel-underlay"></div>
          </div>
        )}
        {!peeled.s2 && (
          <div className={`luxury-sticker-peel stick-layer-2 ${peeled.s1 ? 'state-peeled' : ''}`} onClick={() => triggerPeel('s1')} title="Click to remove">
            <span className="sticker-content-text">🌿 100% BOTANICAL CHEMISTRY</span>
            <div className="sticker-peel-underlay"></div>
          </div>
        )}
        {!peeled.s1 && (
          <div className={`luxury-sticker-peel stick-layer-1 ${peeled.s4 ? 'state-peeled' : ''}`} onClick={() => triggerPeel('s4')} title="Click to remove">
            <span className="sticker-content-text">🎯 OPTIMIZED RITUAL ACTIVE</span>
            <div className="sticker-peel-underlay"></div>
          </div>
        )}
      </div>

      {/* HERO SECTION WITH LOCAL ASSETS SPLIT */}
      <section className="hero-editorial-section">
        <div className="hero-layout-split">
          
          <div className="hero-text-content">
            <span className="hero-eyebrow">Data-Driven Trichology</span>
            <h1>Engineered Care for Individual Strands</h1>
            <p>A luxury biometric ecosystem decoding your hair health in real-time through machine learning scalp diagnostics.</p>
            <Link to="/quiz" className="hero-cta-btn">Begin Cellular Assessment</Link>
          </div>

          {/* Right Block: Dynamic Local Illustration Stack */}
          <div className="hero-image-stack-container illustrated-variant">
            
            {/* Background Illustration */}
            <div className="hero-stacked-img-card layer-back">
              <img src={labIllustration} alt="Trichology Lab Metrics" />
              {/* <span className="img-stack-title"></span> */}
            </div>

            {/* Middle Illustration */}
            <div className="hero-stacked-img-card layer-mid">
              <img src={botanicalIllustration} alt="Organic Lipids Synthesis" />
              {/* <span className="img-stack-title">DIAGRAM_02 // LIPIDS</span> */}
            </div>

            {/* Front Illustration Focus */}
            <div className="hero-stacked-img-card layer-front">
              <img src={strandIllustration} alt="Cellular Microgrid Mapping" />
              {/* <span className="img-stack-title">DIAGRAM_03 // CELL_GRID</span> */}
            </div>
            

          </div>

        </div>
      </section>

      {/* 3D TESTIMONIALS DECK */}
      <section className="testimonials-section">
        <div className="testimonials-section-header">
          <span className="testimonials-section-subtitle">CLINICAL RECORDS</span>
          <h2 className="section-title">Verified Diagnostic Logs</h2>
          <span className="click-prompt-hint">Click the top card to cycle deck</span>
        </div>
        
        <div className="true-isometric-cards-deck">
          {reviewStack.map((card, listIndex) => {
            const isTopCard = listIndex === 0;
            return (
              <div 
                key={card.id}
                onClick={isTopCard ? handleNextCardShift : undefined}
                className={`luxury-stacked-card-node ${isTopCard && isAnimating ? 'state-exiting-drop' : ''}`}
                style={{
                  backgroundColor: card.bg,
                  color: card.text,
                  zIndex: reviewStack.length - listIndex,
                  '--stack-index': listIndex
                }}
              >
                <Quote className="stack-card-watermark-icon" size={36} style={{ color: card.text, opacity: 0.07 }} />
                <div className="stack-card-inner-payload">
                  <span className="stack-card-case-badge" style={{ color: card.text }}>{card.badge}</span>
                  <p className="stack-card-main-quote">"{card.quote}"</p>
                </div>
                <h4 className="stack-card-author-title" style={{ color: card.text }}>— {card.author}</h4>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
