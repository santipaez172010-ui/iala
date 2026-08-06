import { useState } from 'react';
import { Volume2, VolumeX, Flame, Zap, Shield, Heart, Scale } from 'lucide-react';
import { toggleAudioMute, getAudioMuted, playClickSound } from '../utils/audio';

export default function Header({ totalItems, favoritesCount, versusCount, onOpenVersus }) {
  const [muted, setMuted] = useState(getAudioMuted());

  const handleMuteToggle = () => {
    const isNowMuted = toggleAudioMute();
    setMuted(isNowMuted);
    if (!isNowMuted) playClickSound();
  };

  return (
    <header className="dbz-header">
      <div className="header-bg-glow"></div>
      <div className="header-container">
        
        {/* Brand & Logo */}
        <div className="header-brand">
          <div className="dragonball-icon-wrapper">
            <span className="star-icon">★</span>
            <div className="dragonball-sphere"></div>
          </div>
          <div className="brand-text">
            <h1 className="header-title">
              DRAGON BALL <span className="title-highlight">UNIVERSE</span>
            </h1>
            <p className="header-subtitle">
              Explorador de Personajes, Niveles de Ki y Transformaciones
            </p>
          </div>
        </div>

        {/* Global Statistics Badges */}
        <div className="header-stats">
          <div className="stat-pill" title="Total de personajes en la base de datos">
            <Zap className="stat-icon icon-yellow" size={16} />
            <span className="stat-value">{totalItems || 58}</span>
            <span className="stat-label">Personajes</span>
          </div>

          <div className="stat-pill" title="Personajes guardados como favoritos">
            <Heart className="stat-icon icon-red" size={16} />
            <span className="stat-value">{favoritesCount}</span>
            <span className="stat-label">Favoritos</span>
          </div>

          {/* Versus Battle Launcher */}
          <button 
            className={`versus-launcher-btn ${versusCount > 0 ? 'active' : ''}`}
            onClick={() => {
              playClickSound();
              onOpenVersus();
            }}
            title="Comparar poder entre personajes"
          >
            <Scale size={18} />
            <span>Batalla Versus</span>
            {versusCount > 0 && <span className="versus-badge">{versusCount}/2</span>}
          </button>

          {/* Sound Mute/Unmute Toggle */}
          <button 
            className={`audio-toggle-btn ${muted ? 'muted' : ''}`}
            onClick={handleMuteToggle}
            title={muted ? "Activar efectos de sonido del Scouter" : "Silenciar efectos de sonido"}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            <span className="audio-btn-text">{muted ? 'Mudo' : 'Sonido ON'}</span>
          </button>
        </div>

      </div>
    </header>
  );
}
