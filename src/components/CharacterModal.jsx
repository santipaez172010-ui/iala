import { useEffect, useState } from 'react';
import { X, Heart, Scale, Globe, Zap, Flame, Shield, ArrowLeft, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { getCharacterById } from '../services/dragonBallApi';
import { getRaceBadgeTheme, getAffiliationTheme, parseKiValue } from '../utils/formatters';
import { playClickSound, playKiPowerUp, playScouterBeep } from '../utils/audio';

export default function CharacterModal({
  characterSummary,
  onClose,
  isFavorite,
  onToggleFavorite,
  isVersusSelected,
  onToggleVersus,
  onNavigateNext,
  onNavigatePrev
}) {
  const [fullDetail, setFullDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    if (!characterSummary) return;

    setLoading(true);
    setError(null);
    playKiPowerUp();

    getCharacterById(characterSummary.id)
      .then((data) => {
        if (isMounted) {
          setFullDetail(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          console.warn('Could not fetch full details, fallback to summary:', err);
          setFullDetail(characterSummary);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [characterSummary]);

  if (!characterSummary) return null;

  const char = fullDetail || characterSummary;
  const raceTheme = getRaceBadgeTheme(char.race);
  const affTheme = getAffiliationTheme(char.affiliation);

  const kiNum = parseKiValue(char.ki);
  const maxKiNum = parseKiValue(char.maxKi);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-scouter" onClick={(e) => e.stopPropagation()}>
        
        {/* Scouter HUD Top Bar */}
        <div className="modal-hud-header">
          <div className="hud-status">
            <span className="hud-pulse-dot"></span>
            <span className="hud-title">SCOUTER TACTICAL ANALYSIS // ID: #{char.id}</span>
          </div>

          <div className="hud-actions">
            <button 
              className={`hud-action-btn ${isFavorite ? 'active-fav' : ''}`}
              onClick={() => {
                playClickSound();
                onToggleFavorite(char.id);
              }}
              title="Favorito"
            >
              <Heart size={18} className={isFavorite ? 'fill-current' : ''} />
            </button>

            <button 
              className={`hud-action-btn ${isVersusSelected ? 'active-versus' : ''}`}
              onClick={() => {
                playClickSound();
                onToggleVersus(char);
              }}
              title="Comparar Versus"
            >
              <Scale size={18} />
            </button>

            <button className="hud-close-btn" onClick={onClose} title="Cerrar modal">
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Modal Body Grid */}
        <div className="modal-body-scroller">
          <div className="modal-grid-layout">
            
            {/* Left Column: Character Visual & Quick Tags */}
            <div className="modal-left-col">
              <div className="modal-image-wrapper">
                <div className="modal-aura-effect"></div>
                <img 
                  src={char.image} 
                  alt={char.name} 
                  className="modal-character-img"
                />
              </div>

              <div className="modal-tags-container">
                <span 
                  className="modal-tag race"
                  style={{ backgroundColor: raceTheme.bg, color: raceTheme.color, borderColor: raceTheme.border }}
                >
                  Raza: {char.race || 'Desconocido'}
                </span>
                
                <span className="modal-tag gender">
                  Género: {char.gender === 'Male' ? 'Masculino ♂' : char.gender === 'Female' ? 'Femenino ♀' : char.gender || 'N/A'}
                </span>

                <span className="modal-tag affiliation" style={{ borderColor: affTheme.color, color: affTheme.color }}>
                  {affTheme.label}
                </span>

                {char.originPlanet && (
                  <span className="modal-tag planet">
                    <Globe size={14} /> Planeta: {char.originPlanet.name || 'Desconocido'}
                  </span>
                )}
              </div>
            </div>

            {/* Right Column: Complete Stats & Biography */}
            <div className="modal-right-col">
              <div className="modal-character-header">
                <h2 className="modal-char-name">{char.name}</h2>
                {loading && <span className="scouter-loading-badge">Escaneando datos adicionales...</span>}
              </div>

              {/* Power Level Gauge Boxes */}
              <div className="power-boxes-row">
                <div className="power-box base-ki">
                  <div className="power-box-header">
                    <Zap className="text-amber-400" size={18} />
                    <span>KI BASE</span>
                  </div>
                  <div className="power-box-value">{char.ki || '0'}</div>
                </div>

                <div className="power-box max-ki">
                  <div className="power-box-header">
                    <Flame className="text-red-500" size={18} />
                    <span>MAX KI</span>
                  </div>
                  <div className="power-box-value">{char.maxKi || '0'}</div>
                </div>
              </div>

              {/* Character Description */}
              <div className="modal-section-block">
                <h3 className="section-title">Biografía del Personaje</h3>
                <p className="modal-description-text">
                  {char.description || 'Sin descripción disponible para este personaje.'}
                </p>
              </div>

              {/* Origin Planet Info if available */}
              {char.originPlanet && char.originPlanet.description && (
                <div className="modal-section-block planet-block">
                  <h3 className="section-title">
                    <Globe size={16} /> Planeta de Origen: {char.originPlanet.name}
                  </h3>
                  <p className="planet-desc">{char.originPlanet.description}</p>
                </div>
              )}

              {/* Transformations Gallery if available */}
              {char.transformations && char.transformations.length > 0 && (
                <div className="modal-section-block transformations-block">
                  <h3 className="section-title">
                    <Sparkles size={16} className="text-amber-400" /> Transformaciones ({char.transformations.length})
                  </h3>
                  <div className="transformations-grid">
                    {char.transformations.map((trans) => (
                      <div key={trans.id} className="transformation-card">
                        <img 
                          src={trans.image} 
                          alt={trans.name} 
                          className="transformation-img"
                          loading="lazy"
                        />
                        <div className="trans-info">
                          <span className="trans-name">{trans.name}</span>
                          <span className="trans-ki"><Zap size={12} /> Ki: {trans.ki || 'N/A'}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>

        {/* Modal Footer Navigator */}
        <div className="modal-hud-footer">
          <button 
            className="nav-modal-btn"
            onClick={() => {
              playScouterBeep();
              onNavigatePrev();
            }}
          >
            <ArrowLeft size={16} /> Personaje Anterior
          </button>

          <span className="nav-hint">Usa Scouter táctico para navegar</span>

          <button 
            className="nav-modal-btn"
            onClick={() => {
              playScouterBeep();
              onNavigateNext();
            }}
          >
            Siguiente Personaje <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </div>
  );
}
