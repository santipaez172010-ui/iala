import { Heart, Scale, Eye, Zap, Shield, Flame } from 'lucide-react';
import { getRaceBadgeTheme, getAffiliationTheme, parseKiValue } from '../utils/formatters';
import { playClickSound, playScouterBeep } from '../utils/audio';

export default function CharacterCard({
  character,
  isFavorite,
  onToggleFavorite,
  isVersusSelected,
  onToggleVersus,
  onSelectCharacter,
  viewMode = 'grid'
}) {
  const raceTheme = getRaceBadgeTheme(character.race);
  const affTheme = getAffiliationTheme(character.affiliation);

  const kiNum = parseKiValue(character.ki);
  const maxKiNum = parseKiValue(character.maxKi);

  // Calculate Ki gauge percentage relative to max ki or cap gracefully
  let kiPercent = 50;
  if (maxKiNum > 0 && kiNum > 0) {
    kiPercent = Math.min(Math.round((kiNum / maxKiNum) * 100), 100);
    if (kiPercent < 8) kiPercent = 12; // Minimum visual bar width
  } else if (kiNum > 0) {
    kiPercent = 85;
  } else {
    kiPercent = 5;
  }

  const handleCardClick = (e) => {
    // Avoid triggering card modal if clicking action buttons directly
    if (e.target.closest('.card-action-btn') || e.target.closest('.versus-checkbox')) {
      return;
    }
    playScouterBeep();
    onSelectCharacter(character);
  };

  return (
    <div 
      className={`character-card ${viewMode === 'list' ? 'list-view' : ''} ${isVersusSelected ? 'versus-selected' : ''}`}
      onClick={handleCardClick}
    >
      <div className="scouter-frame-top"></div>
      
      {/* Character Image Header */}
      <div className="card-image-container">
        <div className="aura-glow"></div>
        <img 
          src={character.image} 
          alt={character.name} 
          className="character-img"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://dragonball-api.com/characters/goku_normal.webp';
          }}
        />
        
        {/* Race Badge */}
        <span 
          className="race-badge"
          style={{ 
            backgroundColor: raceTheme.bg, 
            color: raceTheme.color, 
            borderColor: raceTheme.border 
          }}
        >
          {character.race || 'Desconocido'}
        </span>

        {/* Favorite Action Button */}
        <button
          className={`card-action-btn favorite-btn ${isFavorite ? 'is-favorite' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            playClickSound();
            onToggleFavorite(character.id);
          }}
          title={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
        >
          <Heart size={18} className={isFavorite ? 'fill-current' : ''} />
        </button>
      </div>

      {/* Card Content & Stats */}
      <div className="card-body">
        <div className="card-header-info">
          <h3 className="character-name">{character.name}</h3>
          <span className="affiliation-tag" style={{ color: affTheme.color }}>
            {affTheme.label}
          </span>
        </div>

        {/* Ki Power Meter Bar */}
        <div className="ki-meter-container">
          <div className="ki-meter-labels">
            <span className="ki-title">
              <Zap size={14} className="ki-icon" /> KI BASE:
            </span>
            <span className="ki-value">{character.ki || '0'}</span>
          </div>
          <div className="ki-bar-background">
            <div 
              className="ki-bar-fill"
              style={{ width: `${kiPercent}%` }}
            ></div>
          </div>

          <div className="ki-max-row">
            <span className="ki-max-label">
              <Flame size={12} /> MAX KI:
            </span>
            <span className="ki-max-value">{character.maxKi || '0'}</span>
          </div>
        </div>

        {/* Card Footer Actions */}
        <div className="card-footer-actions">
          <button
            className={`card-action-btn versus-btn ${isVersusSelected ? 'selected' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              playClickSound();
              onToggleVersus(character);
            }}
            title={isVersusSelected ? "Quitar de la batalla versus" : "Agregar a la batalla versus"}
          >
            <Scale size={15} />
            <span>{isVersusSelected ? 'Seleccionado' : 'Versus'}</span>
          </button>

          <button
            className="card-action-btn details-btn"
            onClick={(e) => {
              e.stopPropagation();
              playScouterBeep();
              onSelectCharacter(character);
            }}
          >
            <Eye size={15} />
            <span>Scouter Ficha</span>
          </button>
        </div>

      </div>
      <div className="scouter-frame-bottom"></div>
    </div>
  );
}
