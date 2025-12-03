import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Home.css';

function Home() {
  const { user, isGuest, logout } = useAuth();
  const navigate = useNavigate();

  const moods = [
    { emoji: '😊', name: 'Feliz', color: '#fbbf24' },
    { emoji: '😌', name: 'Tranquilo', color: '#60a5fa' },
    { emoji: '😢', name: 'Triste', color: '#93c5fd' },
    { emoji: '😠', name: 'Enojado', color: '#f87171' },
    { emoji: '😰', name: 'Ansioso', color: '#a78bfa' },
    { emoji: '🤔', name: 'Pensativo', color: '#818cf8' },
    { emoji: '😴', name: 'Cansado', color: '#94a3b8' },
    { emoji: '🥰', name: 'Enamorado', color: '#f472b6' },
  ];

  const handleCreateCanvas = (mood) => {
    navigate('/canvas', { state: { mood } });
  };

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-brand">
            <span className="nav-icon">🎨</span>
            <span className="nav-title">MoodCanvas</span>
          </div>
          
          <div className="nav-menu">
            <button className="nav-link" onClick={() => navigate('/gallery')}>
              <span>🖼️</span> Galería
            </button>
            <button className="nav-link" onClick={() => navigate('/settings')}>
              <span>⚙️</span> Configuración
            </button>
            <button className="nav-link" onClick={() => navigate('/help')}>
              <span>❓</span> Ayuda
            </button>
            <button className="nav-link logout" onClick={logout}>
              <span>🚪</span> Salir
            </button>
          </div>
        </div>
      </nav>

      <main className="home-main fade-in">
        <div className="welcome-section">
          <h1 className="welcome-title">
            ¡Hola, {user?.username}! {isGuest && '(Modo Invitado)'}
          </h1>
          <p className="welcome-subtitle">
            ¿Cómo te sientes hoy? Elige tu estado de ánimo y crea tu lienzo emocional
          </p>
        </div>

        <div className="mood-grid">
          {moods.map((mood) => (
            <button
              key={mood.name}
              className="mood-card"
              style={{ '--mood-color': mood.color }}
              onClick={() => handleCreateCanvas(mood)}
            >
              <span className="mood-emoji">{mood.emoji}</span>
              <span className="mood-name">{mood.name}</span>
            </button>
          ))}
        </div>

        <div className="quick-actions">
          <button className="action-btn primary" onClick={() => navigate('/canvas')}>
            <span>🎨</span>
            <div>
              <div className="action-title">Lienzo Libre</div>
              <div className="action-desc">Crea sin límites</div>
            </div>
          </button>

          <button className="action-btn secondary" onClick={() => navigate('/gallery')}>
            <span>📊</span>
            <div>
              <div className="action-title">Ver Estadísticas</div>
              <div className="action-desc">Analiza tus emociones</div>
            </div>
          </button>

          <button className="action-btn tertiary" onClick={() => handleCreateCanvas({ emoji: '✨', name: 'Random', color: '#ec4899' })}>
            <span>✨</span>
            <div>
              <div className="action-title">Arte Generativo</div>
              <div className="action-desc">Deja que la IA inspire</div>
            </div>
          </button>
        </div>

        {isGuest && (
          <div className="guest-notice">
            <div className="notice-icon">ℹ️</div>
            <div className="notice-content">
              <h3>Estás en modo invitado</h3>
              <p>Tus creaciones se guardarán localmente. Regístrate para sincronizar en la nube.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Home;
