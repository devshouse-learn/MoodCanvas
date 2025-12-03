import React, { useRef, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Canvas.css';

function Canvas() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentColor, setCurrentColor] = useState('#6366f1');
  const [brushSize, setBrushSize] = useState(5);
  const [tool, setTool] = useState('brush'); // brush, eraser, fill
  const [canvasTitle, setCanvasTitle] = useState('');
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const mood = location.state?.mood;

  const colors = [
    '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e',
    '#f59e0b', '#fbbf24', '#10b981', '#14b8a6',
    '#3b82f6', '#60a5fa', '#a78bfa', '#c084fc',
    '#000000', '#64748b', '#94a3b8', '#ffffff'
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Configurar tamaño del canvas
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    // Fondo blanco
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Si hay un mood seleccionado, agregar efecto de fondo
    if (mood) {
      ctx.fillStyle = mood.color + '10';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  }, [mood]);

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setIsDrawing(true);
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = currentColor;
    }

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const fillCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = currentColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const generateRandomArt = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Limpiar canvas
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Generar arte aleatorio basado en el mood
    const numShapes = Math.floor(Math.random() * 20) + 10;
    
    for (let i = 0; i < numShapes; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = Math.random() * 100 + 20;
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = color + '40';
      ctx.fill();
    }
  };

  const saveCanvas = () => {
    if (!canvasTitle.trim()) {
      alert('Por favor ingresa un título para tu obra');
      return;
    }

    const canvas = canvasRef.current;
    const imageData = canvas.toDataURL('image/png');
    
    const artwork = {
      id: Date.now().toString(),
      title: canvasTitle,
      mood: mood?.name || 'Libre',
      moodEmoji: mood?.emoji || '🎨',
      image: imageData,
      createdAt: new Date().toISOString(),
      userId: user.id
    };

    // Guardar en localStorage
    const artworks = JSON.parse(localStorage.getItem('moodcanvas_artworks') || '[]');
    artworks.push(artwork);
    localStorage.setItem('moodcanvas_artworks', JSON.stringify(artworks));

    alert('¡Obra guardada exitosamente! 🎉');
    setShowSaveDialog(false);
    setCanvasTitle('');
    navigate('/gallery');
  };

  return (
    <div className="canvas-container">
      <div className="canvas-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Volver
        </button>
        <div className="canvas-info">
          <h2>
            {mood ? `${mood.emoji} ${mood.name}` : '🎨 Lienzo Libre'}
          </h2>
        </div>
        <button className="save-btn" onClick={() => setShowSaveDialog(true)}>
          💾 Guardar
        </button>
      </div>

      <div className="canvas-workspace">
        <div className="toolbar">
          <div className="tool-section">
            <h3>Herramientas</h3>
            <div className="tool-buttons">
              <button
                className={`tool-btn ${tool === 'brush' ? 'active' : ''}`}
                onClick={() => setTool('brush')}
                title="Pincel"
              >
                🖌️
              </button>
              <button
                className={`tool-btn ${tool === 'eraser' ? 'active' : ''}`}
                onClick={() => setTool('eraser')}
                title="Borrador"
              >
                🧹
              </button>
              <button
                className="tool-btn"
                onClick={fillCanvas}
                title="Rellenar"
              >
                🪣
              </button>
              <button
                className="tool-btn"
                onClick={clearCanvas}
                title="Limpiar"
              >
                🗑️
              </button>
              <button
                className="tool-btn"
                onClick={generateRandomArt}
                title="Arte Aleatorio"
              >
                ✨
              </button>
            </div>
          </div>

          <div className="tool-section">
            <h3>Tamaño: {brushSize}px</h3>
            <input
              type="range"
              min="1"
              max="50"
              value={brushSize}
              onChange={(e) => setBrushSize(parseInt(e.target.value))}
              className="slider"
            />
          </div>

          <div className="tool-section">
            <h3>Colores</h3>
            <div className="color-palette">
              {colors.map((color) => (
                <button
                  key={color}
                  className={`color-btn ${currentColor === color ? 'active' : ''}`}
                  style={{ background: color }}
                  onClick={() => setCurrentColor(color)}
                  title={color}
                />
              ))}
            </div>
            <input
              type="color"
              value={currentColor}
              onChange={(e) => setCurrentColor(e.target.value)}
              className="color-picker"
            />
          </div>
        </div>

        <div className="canvas-area">
          <canvas
            ref={canvasRef}
            className="drawing-canvas"
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
          />
        </div>
      </div>

      {showSaveDialog && (
        <div className="modal-overlay" onClick={() => setShowSaveDialog(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Guardar tu obra 🎨</h2>
            <input
              type="text"
              placeholder="Dale un título a tu creación"
              value={canvasTitle}
              onChange={(e) => setCanvasTitle(e.target.value)}
              className="title-input"
              autoFocus
            />
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowSaveDialog(false)}>
                Cancelar
              </button>
              <button className="btn-save" onClick={saveCanvas}>
                💾 Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Canvas;
