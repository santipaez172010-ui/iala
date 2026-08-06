import { X, Flame, Zap, Shield, Trophy, Scale, Swords } from 'lucide-react';
import { parseKiValue, getRaceBadgeTheme } from '../utils/formatters';
import { playClickSound, playKiPowerUp } from '../utils/audio';

export default function VersusModal({ selectedList, onClose, onRemoveFromVersus }) {
  if (!selectedList) return null;

  const char1 = selectedList[0];
  const char2 = selectedList[1];

  const ki1 = char1 ? parseKiValue(char1.ki) : 0;
  const ki2 = char2 ? parseKiValue(char2.ki) : 0;

  let winner = null;
  let ratio1 = 50;
  let ratio2 = 50;

  if (char1 && char2) {
    if (ki1 > ki2) {
      winner = char1;
      ratio1 = Math.min(Math.max(Math.round((ki1 / (ki1 + ki2)) * 100), 65), 85);
      ratio2 = 100 - ratio1;
    } else if (ki2 > ki1) {
      winner = char2;
      ratio2 = Math.min(Math.max(Math.round((ki2 / (ki1 + ki2)) * 100), 65), 85);
      ratio1 = 100 - ratio2;
    } else {
      ratio1 = 50;
      ratio2 = 50;
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-versus" onClick={(e) => e.stopPropagation()}>
        
        <div className="versus-header">
          <div className="versus-title-area">
            <Swords className="versus-icon text-amber-400" size={24} />
            <h2>SIMULADOR DE BATALLA Y PODER KI</h2>
          </div>
          <button className="hud-close-btn" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        {selectedList.length === 0 ? (
          <div className="versus-empty-state">
            <Scale size={48} className="text-slate-600 mb-2" />
            <h3>No has seleccionado personajes para la batalla</h3>
            <p>Haz clic en el botón "Versus" en 2 tarjetas de personajes para comparar sus niveles de ki.</p>
          </div>
        ) : (
          <div className="versus-body">
            
            {/* Energy Collision Bar */}
            {char1 && char2 && (
              <div className="collision-bar-section">
                <div className="collision-bar-wrapper">
                  <div className="collision-side char1-bar" style={{ width: `${ratio1}%` }}>
                    <span>{char1.name} ({ratio1}%)</span>
                  </div>
                  <div className="collision-spark">⚡ VS ⚡</div>
                  <div className="collision-side char2-bar" style={{ width: `${ratio2}%` }}>
                    <span>{char2.name} ({ratio2}%)</span>
                  </div>
                </div>

                {winner ? (
                  <div className="winner-announcement">
                    <Trophy size={20} className="text-amber-400" />
                    <span>¡Ganador Estimado de la Batalla: <strong className="text-amber-300">{winner.name}</strong>!</span>
                  </div>
                ) : (
                  <div className="winner-announcement neutral">
                    <span>¡Poder de Ki equilibrado o indeterminado!</span>
                  </div>
                )}
              </div>
            )}

            {/* Fighter 1 vs Fighter 2 Side by Side */}
            <div className="versus-clash-grid">
              
              {/* Fighter 1 */}
              <div className={`fighter-card ${winner === char1 ? 'is-winner' : ''}`}>
                {char1 ? (
                  <>
                    <button 
                      className="remove-fighter-btn"
                      onClick={() => onRemoveFromVersus(char1.id)}
                      title="Quitar"
                    >
                      <X size={16} />
                    </button>
                    {winner === char1 && <div className="winner-crown">👑 GANADOR</div>}
                    <div className="fighter-img-box">
                      <img src={char1.image} alt={char1.name} />
                    </div>
                    <h3>{char1.name}</h3>
                    <span className="fighter-race">{char1.race}</span>

                    <div className="fighter-stats-list">
                      <div className="stat-row">
                        <span><Zap size={14} /> Ki Base:</span>
                        <strong>{char1.ki}</strong>
                      </div>
                      <div className="stat-row">
                        <span><Flame size={14} /> Max Ki:</span>
                        <strong>{char1.maxKi}</strong>
                      </div>
                      <div className="stat-row">
                        <span>Afiliación:</span>
                        <span>{char1.affiliation || 'N/A'}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="fighter-placeholder">
                    <span>Selecciona 1er Luchador</span>
                  </div>
                )}
              </div>

              {/* VS Divider */}
              <div className="versus-middle-badge">
                <span className="vs-circle">VS</span>
              </div>

              {/* Fighter 2 */}
              <div className={`fighter-card ${winner === char2 ? 'is-winner' : ''}`}>
                {char2 ? (
                  <>
                    <button 
                      className="remove-fighter-btn"
                      onClick={() => onRemoveFromVersus(char2.id)}
                      title="Quitar"
                    >
                      <X size={16} />
                    </button>
                    {winner === char2 && <div className="winner-crown">👑 GANADOR</div>}
                    <div className="fighter-img-box">
                      <img src={char2.image} alt={char2.name} />
                    </div>
                    <h3>{char2.name}</h3>
                    <span className="fighter-race">{char2.race}</span>

                    <div className="fighter-stats-list">
                      <div className="stat-row">
                        <span><Zap size={14} /> Ki Base:</span>
                        <strong>{char2.ki}</strong>
                      </div>
                      <div className="stat-row">
                        <span><Flame size={14} /> Max Ki:</span>
                        <strong>{char2.maxKi}</strong>
                      </div>
                      <div className="stat-row">
                        <span>Afiliación:</span>
                        <span>{char2.affiliation || 'N/A'}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="fighter-placeholder">
                    <span>Selecciona 2do Luchador para comparar</span>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
