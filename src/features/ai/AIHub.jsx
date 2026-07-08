import React, { useState, useRef, useEffect } from 'react';
import './AIHub.css';

const HAIR_LAYERS = [
  { id: 1, name: 'Cuticle Layer (Top)', info: 'The upper protective scale barrier. Moving your mouse closer expands these parameters live to simulate chemical swelling or heat damage.' },
  { id: 2, name: 'Upper Cortex', info: 'The structural fiber matrix directly under the top shield layer. Houses high-density moisture content and vertical protein chains.' },
  { id: 3, name: 'Medulla Center', info: 'The structural core intersection of the strand. This acts as the geometric center of our canvas rendering simulation.' },
  { id: 4, name: 'Lower Cortex', info: 'Deep anchor point for complex disulfide and hydrogen structural bonds. Greatly impacts overall shape memory and tensile strength.' },
  { id: 5, name: 'Lipid Base (Bottom)', info: 'The moisture retention seal tracking the lower threshold parameters of the simulated hair strand profile.' }
];

export default function AIHub() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Welcome to the AI Chat Hub! Feel free to ask any hair care, product formulation, or chemistry questions here.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // FIXED: Changed initial state value to an individual node object, not the full array list
  const [activeLayer, setActiveLayer] = useState(HAIR_LAYERS[0]);
  
  const canvasRef = useRef(null);
  const chatEndRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const rotationAngleRef = useRef(0);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const cx = canvas.width / 2;
      const startY = 40;
      const endY = canvas.height - 40;

      ctx.beginPath();
      ctx.moveTo(cx, startY);
      ctx.lineTo(cx, endY);
      ctx.strokeStyle = 'rgba(255, 245, 225, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      rotationAngleRef.current += 0.02;

      HAIR_LAYERS.forEach((layer, index) => {
        const ry = startY + ((endY - startY) / 6) * (index + 1);
        const dx = mousePos.x - cx;
        const dy = mousePos.y - ry;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 200;
        const distortionFactor = Math.max(0, (maxDist - distance) / maxDist);
        
        const baseRadiusX = 24 + (distortionFactor * 40);
        const baseRadiusY = 8 + (distortionFactor * 10);
        
        ctx.beginPath();
        const steps = 60;
        
        for (let i = 0; i <= steps; i++) {
          const theta = (i / steps) * Math.PI * 2;
          const currentAngle = theta + rotationAngleRef.current;
          
          const x3d = Math.cos(currentAngle) * baseRadiusX;
          const z3d = Math.sin(currentAngle) * baseRadiusX;
          const y3d = Math.sin(theta) * baseRadiusY;

          const perspectiveScale = 1 + (z3d * 0.003);
          const screenX = cx + x3d * perspectiveScale;
          const screenY = ry + y3d * perspectiveScale;

          if (i === 0) ctx.moveTo(screenX, screenY);
          else ctx.lineTo(screenX, screenY);
        }

        if (activeLayer.id === layer.id) {
          ctx.strokeStyle = '#FAF3E0';
          ctx.lineWidth = 2.5;
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#F7E7CE';
        } else {
          ctx.strokeStyle = 'rgba(247, 231, 206, 0.45)';
          ctx.lineWidth = 1;
          ctx.shadowBlur = 0;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        const nodeAngle = rotationAngleRef.current + (index * (Math.PI / 2.5));
        const nodeX = cx + Math.cos(nodeAngle) * baseRadiusX * (1 + Math.sin(nodeAngle) * baseRadiusX * 0.003);
        const nodeY = ry + Math.sin(nodeAngle - rotationAngleRef.current) * baseRadiusY;

        ctx.beginPath();
        ctx.arc(nodeX, nodeY, 4, 0, 2 * Math.PI);
        ctx.fillStyle = activeLayer.id === layer.id ? '#F7E7CE' : 'rgba(247, 231, 206, 0.85)';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [mousePos, activeLayer]);

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    
    const startY = 40;
    const endY = canvas.height - 40;
    const segmentLength = (endY - startY) / 6;

    let closestIndex = 0;
    let minDiff = Infinity;

    HAIR_LAYERS.forEach((layer, index) => {
      const ry = startY + segmentLength * (index + 1);
      const diff = Math.abs(clickY - ry);
      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = index;
      }
    });

    if (minDiff < segmentLength * 0.6) {
      setActiveLayer(HAIR_LAYERS[closestIndex]);
    }
  };

  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  // SECURED FRONTEND CHAT HANDLER: Routed clean via Vite server proxy settings map parameters
  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

    if (!GROQ_API_KEY) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: '🚨 Vite Setup Error: VITE_GROQ_API_KEY is missing from your environmental .env config file.' }
      ]);
      return;
    }

    const userMessage = { role: 'user', content: input };
    const updatedMessages = [...messages, userMessage];
    
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      // Safely leverage the proxy setup we verified inside your vite.config.js mapping rules
      const response = await fetch("/groq-api/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: updatedMessages.map(msg => ({ role: msg.role, content: msg.content }))
        })
      });

      if (!response.ok) {
        throw new Error(`Groq API responded with a bad status code of ${response.status}`);
      }

      const data = await response.json();
      const reply = data.choices?.[0]?.message?.content || 'No response received from model layer.';
      
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch (error) {
      console.error("Chat sync exception error caught:", error);
      setMessages((prev) => [...prev, { role: 'assistant', content: `Network execution error: ${error.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="hub-container">
      <div className="workspace-layout">
        
        {/* LEFT COLUMN: 3D Model Panel */}
        <div className="visualizer-panel">
          <div className="simulation-meta-title">• STRAND SIMULATION</div>
          
          <div className="canvas-container-box">
            <canvas 
              ref={canvasRef}
              width={340}
              height={280}
              onMouseMove={handleMouseMove}
              onClick={handleCanvasClick}
              className="vector-hair-canvas"
            />
            <div className="canvas-footer-hint">
              Move mouse inside box to distort cuticle expansion parameters live.
            </div>
          </div>

          <div className="info-card">
            <h3 className="panel-title">{activeLayer.name}</h3>
            <p className="panel-text">{activeLayer.info}</p>
            <span className="layer-badge">Sim Track ID: 0{activeLayer.id}</span>
          </div>
        </div>

        {/* RIGHT COLUMN: AI Chat Panel */}
        <div className="chat-panel">
          <div className="chat-window">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`message-bubble ${msg.role === 'user' ? 'user-bubble' : 'assistant-bubble'}`}
              >
                {msg.content}
              </div>
            ))}
            {isLoading && <div className="chat-loading">AI analytical core processing...</div>}
            <div ref={chatEndRef} />
          </div>

          {/* FIXED & COMPLETED FORM INTERFACE STRUCTURE ELEMENT LINKS */}
          <form onSubmit={handleSend} className="input-area">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about formulation weights or lipid metrics..."
              disabled={isLoading}
              className="chat-input-field"
            />
            <button 
              type="submit" 
              disabled={isLoading || !input.trim()} 
              className="chat-submit-btn"
            >
              Send
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
