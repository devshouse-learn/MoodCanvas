import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Settings.css';

function Settings() {
  const navigate = useNavigate();
  const { user, isGuest, updateUserSettings, logout } = useAuth();
  const [settings, setSettings] = useState(user?.settings || {
    theme: 'gradient',
    notifications: true,
    autoSave: true,
    dailyReminder: true
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleToggle = (key) => {
    const newSettings = { ...settings, [key]: !settings[key] };
    setSettings(newSettings);
  };

  const handleThemeChange = (theme) => {
    const newSettings = { ...settings, theme };
    setSettings(newSettings);
  };

  const handleSave = () => {
    updateUserSettings(settings);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleClearData = () => {
    if (window.confirm('¿Estás seguro? Esto eliminará todas tus obras guardadas.')) {
      const allArtworks = JSON.parse(localStorage.getItem('moodcanvas_artworks') || '[]');
      const otherArtworks = allArtworks.filter(art => art.userId !== user.id);
      localStorage.setItem('moodcanvas_artworks', JSON.stringify(otherArtworks));
      alert('Datos eliminados exitosamente');
    }
  };

  const handleDeleteAccount = () => {
    if (window.confirm('¿Estás seguro? Esta acción no se puede deshacer.')) {
      // Eliminar obras del usuario
      const allArtworks = JSON.parse(localStorage.getItem('moodcanvas_artworks') || '[]');
      const otherArtworks = allArtworks.filter(art => art.userId !== user.id);
      localStorage.setItem('moodcanvas_artworks', JSON.stringify(otherArtworks));
      
      // Eliminar usuario
      const users = JSON.parse(localStorage.getItem('moodcanvas_users') || '[]');
      const updatedUsers = users.filter(u => u.id !== user.id);
      localStorage.setItem('moodcanvas_users', JSON.stringify(updatedUsers));
      
      logout();
      navigate('/login');
    }
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Volver
        </button>
        <h1>⚙️ Configuración</h1>
        <div></div>
      </div>

      <div className="settings-content fade-in">
        <div className="settings-section">
          <div className="section-header">
            <h2>👤 Perfil</h2>
          </div>
          <div className="profile-card">
            <div className="profile-avatar">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <h3>{user?.username}</h3>
              {!isGuest && <p>{user?.email}</p>}
              {isGuest && <p className="guest-label">Modo Invitado</p>}
            </div>
          </div>
        </div>

        <div className="settings-section">
          <div className="section-header">
            <h2>🎨 Apariencia</h2>
          </div>
          <div className="theme-options">
            <div 
              className={`theme-card ${settings.theme === 'gradient' ? 'active' : ''}`}
              onClick={() => handleThemeChange('gradient')}
            >
              <div className="theme-preview gradient"></div>
              <span>Gradiente</span>
            </div>
            <div 
              className={`theme-card ${settings.theme === 'light' ? 'active' : ''}`}
              onClick={() => handleThemeChange('light')}
            >
              <div className="theme-preview light"></div>
              <span>Claro</span>
            </div>
            <div 
              className={`theme-card ${settings.theme === 'dark' ? 'active' : ''}`}
              onClick={() => handleThemeChange('dark')}
            >
              <div className="theme-preview dark"></div>
              <span>Oscuro</span>
            </div>
          </div>
        </div>

        {!isGuest && (
          <div className="settings-section">
            <div className="section-header">
              <h2>🔔 Preferencias</h2>
            </div>
            <div className="settings-options">
              <div className="setting-item">
                <div className="setting-info">
                  <h3>Notificaciones</h3>
                  <p>Recibe avisos sobre nuevas funciones</p>
                </div>
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={settings.notifications}
                    onChange={() => handleToggle('notifications')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>Guardado automático</h3>
                  <p>Guarda tus obras automáticamente</p>
                </div>
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={settings.autoSave}
                    onChange={() => handleToggle('autoSave')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>Recordatorio diario</h3>
                  <p>Te recordamos expresar tus emociones</p>
                </div>
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={settings.dailyReminder}
                    onChange={() => handleToggle('dailyReminder')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>
        )}

        <div className="settings-section">
          <div className="section-header">
            <h2>💾 Datos</h2>
          </div>
          <div className="data-options">
            <button className="data-btn warning" onClick={handleClearData}>
              <span>🗑️</span>
              <div>
                <div className="btn-title">Borrar obras</div>
                <div className="btn-desc">Elimina todas tus obras guardadas</div>
              </div>
            </button>

            {!isGuest && (
              <button className="data-btn danger" onClick={handleDeleteAccount}>
                <span>⚠️</span>
                <div>
                  <div className="btn-title">Eliminar cuenta</div>
                  <div className="btn-desc">Acción permanente e irreversible</div>
                </div>
              </button>
            )}
          </div>
        </div>

        <div className="settings-actions">
          <button className="btn-save" onClick={handleSave}>
            💾 Guardar Cambios
          </button>
        </div>

        {showSuccess && (
          <div className="success-toast">
            ✅ Configuración guardada exitosamente
          </div>
        )}
      </div>
    </div>
  );
}

export default Settings;
