import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Gallery.css';

function Gallery() {
  const [artworks, setArtworks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selectedArt, setSelectedArt] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  const loadArtworks = React.useCallback(() => {
    const allArtworks = JSON.parse(localStorage.getItem('moodcanvas_artworks') || '[]');
    const userArtworks = allArtworks.filter(art => art.userId === user.id);
    setArtworks(userArtworks.reverse());
  }, [user]);

  useEffect(() => {
    loadArtworks();
  }, [loadArtworks]);

  const filteredArtworks = filter === 'all' 
    ? artworks 
    : artworks.filter(art => art.mood === filter);

  const moods = [...new Set(artworks.map(art => art.mood))];

  const deleteArtwork = (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta obra?')) {
      const allArtworks = JSON.parse(localStorage.getItem('moodcanvas_artworks') || '[]');
      const updated = allArtworks.filter(art => art.id !== id);
      localStorage.setItem('moodcanvas_artworks', JSON.stringify(updated));
      loadArtworks();
      setSelectedArt(null);
    }
  };

  const downloadArtwork = (artwork) => {
    const link = document.createElement('a');
    link.download = `${artwork.title}.png`;
    link.href = artwork.image;
    link.click();
  };

  const getMoodStats = () => {
    const stats = {};
    artworks.forEach(art => {
      stats[art.mood] = (stats[art.mood] || 0) + 1;
    });
    return stats;
  };

  const stats = getMoodStats();

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Volver
        </button>
        <h1>Mi Galería 🖼️</h1>
        <div className="stats-badge">
          {artworks.length} {artworks.length === 1 ? 'obra' : 'obras'}
        </div>
      </div>

      {artworks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎨</div>
          <h2>Aún no hay obras</h2>
          <p>Comienza a crear tu primera obra de arte emocional</p>
          <button className="btn-primary" onClick={() => navigate('/canvas')}>
            Crear Primera Obra
          </button>
        </div>
      ) : (
        <>
          <div className="gallery-controls">
            <div className="filter-buttons">
              <button
                className={filter === 'all' ? 'active' : ''}
                onClick={() => setFilter('all')}
              >
                Todas ({artworks.length})
              </button>
              {moods.map(mood => (
                <button
                  key={mood}
                  className={filter === mood ? 'active' : ''}
                  onClick={() => setFilter(mood)}
                >
                  {mood} ({stats[mood]})
                </button>
              ))}
            </div>
          </div>

          <div className="mood-stats">
            <h3>Estadísticas Emocionales 📊</h3>
            <div className="stats-grid">
              {Object.entries(stats).map(([mood, count]) => {
                const percentage = (count / artworks.length * 100).toFixed(1);
                return (
                  <div key={mood} className="stat-card">
                    <div className="stat-header">
                      <span className="stat-mood">{mood}</span>
                      <span className="stat-count">{count}</span>
                    </div>
                    <div className="stat-bar">
                      <div 
                        className="stat-fill" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="stat-percentage">{percentage}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="artworks-grid">
            {filteredArtworks.map((artwork) => (
              <div 
                key={artwork.id} 
                className="artwork-card"
                onClick={() => setSelectedArt(artwork)}
              >
                <div className="artwork-image">
                  <img src={artwork.image} alt={artwork.title} />
                  <div className="artwork-overlay">
                    <span className="view-icon">👁️ Ver detalles</span>
                  </div>
                </div>
                <div className="artwork-info">
                  <h3>{artwork.title}</h3>
                  <div className="artwork-meta">
                    <span>{artwork.moodEmoji} {artwork.mood}</span>
                    <span>{new Date(artwork.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {selectedArt && (
        <div className="modal-overlay" onClick={() => setSelectedArt(null)}>
          <div className="modal-detail" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedArt(null)}>
              ✕
            </button>
            <img src={selectedArt.image} alt={selectedArt.title} />
            <div className="detail-info">
              <h2>{selectedArt.title}</h2>
              <div className="detail-meta">
                <span>{selectedArt.moodEmoji} {selectedArt.mood}</span>
                <span>📅 {new Date(selectedArt.createdAt).toLocaleString()}</span>
              </div>
              <div className="detail-actions">
                <button 
                  className="btn-download"
                  onClick={() => downloadArtwork(selectedArt)}
                >
                  ⬇️ Descargar
                </button>
                <button 
                  className="btn-delete"
                  onClick={() => deleteArtwork(selectedArt.id)}
                >
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
