import React, { useState, useEffect } from 'react';
import { Camera, RefreshCw, CheckCircle, Trash2, Loader2 } from 'lucide-react';
import { createHairScan } from '../../utils/hairScanService';
import './HairScan.css';

export default function HairScan() {
  const [scanning, setScanning] = useState(false);
  const [complete, setComplete] = useState(false);
  const [savingToDb, setSavingToDb] = useState(false); // New state to manage loading during DB & Email delivery
  
  // Local state to keep track of items added from the shop
  const [cartItems, setCartItems] = useState([]);

  // Sync state data on mount and whenever custom actions update local storage
  useEffect(() => {
    loadCartData();
    window.addEventListener('strands_cart_updated', loadCartData);
    return () => window.removeEventListener('strands_cart_updated', loadCartData);
  }, []);

  const loadCartData = () => {
    const rawData = localStorage.getItem('strands_cart') || '[]';
    setCartItems(JSON.parse(rawData));
  };

  const handleRemoveItem = (id) => {
    const freshCart = cartItems.filter(item => item.id !== id);
    localStorage.setItem('strands_cart', JSON.stringify(freshCart));
    setCartItems(freshCart);
    window.dispatchEvent(new Event('strands_cart_updated'));
  };

  const calculateTotal = () => {
    return cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0).toFixed(2);
  };

  // Triggers scanning, generates dummy vision metrics data, and pushes everything to the database & email stream
  const triggerScan = () => {
    setScanning(true);
    setComplete(false);
    
    setTimeout(async () => {
      setScanning(false);
      setComplete(true);
      setSavingToDb(true);

      try {
        // Mock payload mimicking data points your vision model maps from the photo upload
        // Mock payload tailored for Straight Hair (Type 1A/1B) Structural Diagnostics
const analyzedData = {
  imageUrl: "https: ", 
  hairScore: 84,
  hairType: "Type 1B Straight & Fine Matrix",
  scalpCondition: "Hyper-Active Sebum Production",
  primaryConcern: "Root oil accumulation, structural flattening, & cortical density weight stress",
  routineAction: "Introduce a tea tree infused clarifying wash to stabilize active root lipids. Apply a botanical volumizing mist strictly to mid-shaft lengths, avoiding direct root contact to maintain lightweight, fluid strand separation."
};

        // Executes database tracking save AND emails the user via your Resend pipeline automatically
        await createHairScan(analyzedData);
        console.log("Success! Scan saved securely to profile and report delivered to inbox.");
      } catch (error) {
        console.error("Pipeline Sync Error:", error.message);
        alert(`Could not sync scan results: ${error.message}`);
      } finally {
        setSavingToDb(false);
      }
    }, 3000);
  };

  return (
    <div className="scan-workspace">
      <div className="scan-layout-grid">
        
        {/* LEFT PANEL: Original Scanner and Metric Cards */}
        <div className="viewfinder-module">
          <div className={`camera-lens-emulation ${scanning ? 'is-scanning' : ''}`}>
            {scanning && <div className="laser-scanner-line" />}
            {savingToDb ? (
              <Loader2 className="scan-status-icon loading-spinner" />
            ) : complete ? (
              <CheckCircle className="scan-status-icon complete" />
            ) : (
              <Camera className="scan-status-icon active" />
            )}
          </div>
          
          <button 
            onClick={triggerScan} 
            disabled={scanning || savingToDb} 
            className="scan-trigger-action"
          >
            {scanning ? 'Computing Follicle Rows...' : savingToDb ? 'Delivering Report via Mail...' : 'Initiate Scalp Matrix Scan'}
          </button>

          {/* Hover Glow Metric Card */}
          <div className="scan-metrics-card glow-on-hover">
            <h3>Follicle Metrics</h3>
            <div className="metric-row">
              <span>Estimated Density:</span>
              <strong>{complete ? '840 / cm²' : '--'}</strong>
            </div>
            <div className="metric-row">
              <span>Porosity Coefficient:</span>
              <strong>{complete ? 'High Porosity (3A)' : '--'}</strong>
            </div>
            <div className="metric-row">
              <span>Scalp Sebum Index:</span>
              <strong>{complete ? 'Mild Dehydration' : '--'}</strong>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Live Cart View Overlay Container */}
        <div className="scan-cart-overlay-panel">
          <div className="cart-panel-header">
            <h3>🛒 Diagnostics Cart ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})</h3>
          </div>
          
          <div className="cart-items-scroller-stack">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-checkout-item-node">
                <div className="cart-node-meta">
                  <span className="cart-node-title">{item.title}</span>
                  <span className="cart-node-sub">Qty: {item.quantity} × ${parseFloat(item.price).toFixed(2)}</span>
                </div>
                <button onClick={() => handleRemoveItem(item.id)} className="cart-node-remove-btn" title="Remove Item">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            
            {cartItems.length === 0 && (
              <p className="empty-cart-display-hint">
                No active prescriptions. Visit the Shop to load custom formulations.
              </p>
            )}
          </div>

          <div className="cart-panel-footer">
            <div className="cart-summary-total-row">
              <span>Checkout Total:</span>
              <strong>${calculateTotal()}</strong>
            </div>
            <button 
              disabled={cartItems.length === 0} 
              className="checkout-action-btn"
              onClick={() => alert('Order generated securely based on prescription matrix!')}
            >
              Secure Checkout
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}




