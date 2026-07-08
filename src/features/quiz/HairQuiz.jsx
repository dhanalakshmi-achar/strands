import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PenTool, CheckCircle, Sparkles, Smile, ArrowRight, Heart } from 'lucide-react';
import './Quiz.css';

// 1. Hair Type Local Asset Imports
import imgStraight from '../../assets/images/hair-straight.png';
import imgWavy from '../../assets/images/hair-wavy.png';
import imgCurly from '../../assets/images/hair-curly.png';
import imgCoily from '../../assets/images/hair-coily.png';
import imgHalo from '../../assets/images/hair-frizzy.png';
import imgCombo from '../../assets/hair-color.jpg';

// 2. Mood Local Asset Imports
import moodCalmImg from '../../assets/illustrations/mood-calm.png';
import moodBoldImg from '../../assets/illustrations/mood-bold.png';
import moodRomanticImg from '../../assets/illustrations/mood-romantic.png';
import moodPowerImg from '../../assets/illustrations/mood-power.png';

// 3. Hairstyle Result Local Asset Imports
import styleWaves from '../../assets/illustrations/style-waves.png';
import stylePony from '../../assets/illustrations/style-pony.png';
import styleBraid from '../../assets/illustrations/style-braid.png';
import styleBun from '../../assets/illustrations/style-bun.png';

export default function HairQuiz() {
  const navigate = useNavigate();
  
  // ✅ Fixed: Removed duplicate useState lines
  const [selectedHair, setSelectedHair] = useState('straight');
  const [selectedMood, setSelectedMood] = useState(null); 

  const hairTypes = [
    { id: 'straight', label: 'Straight', desc: 'Sleek, fine', img: imgStraight },
    { id: 'wavy', label: 'Wavy', desc: 'Soft S-bends', img: imgWavy },
    { id: 'curly', label: 'Curly', desc: 'Springy coils', img: imgCurly },
    { id: 'coily', label: 'Coily', desc: 'Tight kinks', img: imgCoily },
    { id: 'halo', label: 'Halo of Fluff', desc: 'Voluminous cloud', img: imgHalo },
    { id: 'combo', label: 'Combination Scalp', desc: 'Mixed profiles', img: imgCombo },
  ];

  const moodStyles = [
    { 
      id: 'calm', 
      name: 'Calm', 
      tag: 'Smooth & relaxed look', 
      img: moodCalmImg,
      styleResult: { name: 'Soft Cascading Waves', details: 'Hydrating mist + scalp serum', resultImg: styleWaves }
    },
    { 
      id: 'bold', 
      name: 'Bold', 
      tag: 'High definition volume', 
      img: moodBoldImg,
      styleResult: { name: 'Slicked High Pony', details: 'Liquid hold + edge gloss', resultImg: stylePony }
    },
    { 
      id: 'romantic', 
      name: 'Romantic', 
      tag: 'Soft effortless texture', 
      img: moodRomanticImg,
      styleResult: { name: 'Braided Halo', details: 'Texture cream + pearl pins', resultImg: styleBraid }
    },
    { 
      id: 'power', 
      name: 'Power', 
      tag: 'Sleek geometric hold', 
      img: moodPowerImg,
      styleResult: { name: 'Sculpted Low Chignon', details: 'Mirror gloss pomade', resultImg: styleBun }
    },
  ];

  const activeMoodData = moodStyles.find(m => m.id === selectedMood);

  return (
    <div className="stacked-quiz-workspace">
      
      {/* 🔝 SECTION 1: PERSONALISATION (LOCKED TO THE TOP ROW) */}
      <section className="quiz-vertical-block personalization-top-block">
        <div className="block-editorial-header">
          <span className="section-eyebrow-tag">01 / ARCHITECTURE</span>
          <h2>What's your hair like?</h2>
          <p>Tap to change your fundamental profile parameter fields at any point.</p>
        </div>

        {/* Clean, space-efficient horizontal grid array for top selection */}
        <div className="hair-types-horizontal-row-grid">
          {hairTypes.map((hair) => {
            const isSelected = selectedHair === hair.id;
            return (
              <div 
                key={hair.id}
                className={`hair-profile-card-minimal ${isSelected ? 'is-active-card' : ''}`}
                onClick={() => setSelectedHair(hair.id)}
              >
                <div className="minimal-card-thumbnail">
                  <img src={hair.img} alt="" className="minimal-hair-img" />
                </div>
                <div className="minimal-card-text">
                  <h3>{hair.label}</h3>
                  <p>{hair.desc}</p>
                </div>
                {isSelected && (
                  <div className="minimal-check-badge">
                    <CheckCircle size={14} fill="var(--espresso-brown)" color="#FFF" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ⬇️ SECTION 2: MOOD HAIR (EXPANDED TO THE BOTTOM BED) */}
      <section className="quiz-vertical-block mood-bottom-block">
        <div className="block-editorial-header">
          <span className="section-eyebrow-tag">02 / VISUAL RITUAL</span>
          <h2>How do you feel tonight?</h2>
          <p>Pick your current mood parameter. Our deep formulation matrices adjust to map your style look.</p>
        </div>

        {/* Wide, immersive 2x2 luxury layout grid featuring your cursor hover glow paths */}
        <div className="luxury-mood-grid-2x2">
          {moodStyles.map((mood) => {
            const isActive = selectedMood === mood.id;
            return (
              <button 
                key={mood.id}
                className={`premium-glow-mood-box ${isActive ? 'box-selected-active' : ''}`}
                onClick={() => setSelectedMood(mood.id)}
              >
                <div className="mood-box-interior-alignment">
                  <div className="mood-box-left-artwork">
                    <img src={mood.img} alt={mood.name} className="artwork-image-element" />
                  </div>
                  
                  <div className="mood-box-right-metadata">
                    <div className="metadata-title-row">
                      <Smile size={18} className="mood-header-smile-icon" />
                      <h3>{mood.name}</h3>
                    </div>
                    <p>{mood.tag}</p>
                  </div>
                </div>
                {/* Visual anchor point for luxury border outline tracking */}
                <div className="glow-border-overlay-element" />
              </button>
            );
          })}
        </div>

        {/* 🎬 DYNAMIC STYLE PREVIEW: Slides out seamlessly right beneath the 2x2 grid */}
        {activeMoodData && (
          <div className="hairstyle-slide-down-card premium-reveal-card">
            <span className="reveal-micro-eyebrow">CURATED APPLICATION FOR YOUR {activeMoodData.name.toUpperCase()} MOOD</span>
            
            <div className="reveal-content-split">
              <div className="hairstyles-result-image-holder">
                <img 
                  src={activeMoodData.styleResult.resultImg} 
                  alt={activeMoodData.styleResult.name} 
                  className="result-avatar-asset"
                />
              </div>
              
              <div className="reveal-text-details">
                <h3>{activeMoodData.styleResult.name}</h3>
                <p className="treatment-tag-details">{activeMoodData.styleResult.details}</p>
              </div>
            </div>

            <div className="reveal-buttons-row">
              {/* ✅ Fixed: Changed layout click action to route to the shop page loop smoothly */}
              <button className="ar-action-link-btn" onClick={() => navigate('/shop')}>
                <span>Get Products</span>
                <ArrowRight size={16} />
              </button>
              <button className="save-look-action-btn">
                <Heart size={16} />
                <span>Save look</span>
              </button>
            </div>
          </div>
        )}

        <div className="adaptation-success-banner generic-quiz-footer-banner">
          <Sparkles size={16} />
          <span>Strands AI engine will optimize formulation parameters based on these settings.</span>
        </div>
      </section>

    </div>
  );
}
