import { Search, X, Filter, LayoutGrid, List, Heart, RotateCcw } from 'lucide-react';
import { playClickSound, playScouterBeep } from '../utils/audio';

const RACES = [
  { id: '', label: 'Todas las Razas' },
  { id: 'Saiyan', label: 'Saiyan' },
  { id: 'Human', label: 'Humano' },
  { id: 'Namekian', label: 'Namekiano' },
  { id: 'Frieza Race', label: 'Raza Frieza' },
  { id: 'Android', label: 'Androide' },
  { id: 'Majin', label: 'Majin' },
  { id: 'God', label: 'Dios' },
  { id: 'Angel', label: 'Ángel' },
];

export default function SearchFilters({
  searchTerm,
  setSearchTerm,
  selectedRace,
  setSelectedRace,
  selectedGender,
  setSelectedGender,
  selectedAffiliation,
  setSelectedAffiliation,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  showFavoritesOnly,
  setShowFavoritesOnly,
  onResetFilters
}) {
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleRaceSelect = (raceId) => {
    playScouterBeep();
    setSelectedRace(raceId);
  };

  return (
    <section className="search-filters-section">
      <div className="search-filters-container">
        
        {/* Main Search Bar & Quick Controls */}
        <div className="search-bar-row">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              className="search-input"
              placeholder="Buscar personaje (ej: Goku, Vegeta, Broly, Cell)..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
            {searchTerm && (
              <button 
                className="clear-search-btn"
                onClick={() => {
                  playClickSound();
                  setSearchTerm('');
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="quick-actions-row">
            {/* View mode toggle */}
            <div className="view-mode-toggle" title="Cambiar vista">
              <button
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => {
                  playClickSound();
                  setViewMode('grid');
                }}
              >
                <LayoutGrid size={18} />
                <span>Cuadrícula</span>
              </button>
              <button
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => {
                  playClickSound();
                  setViewMode('list');
                }}
              >
                <List size={18} />
                <span>Scouter Lista</span>
              </button>
            </div>

            {/* Favorites filter toggle */}
            <button
              className={`favorites-filter-btn ${showFavoritesOnly ? 'active' : ''}`}
              onClick={() => {
                playClickSound();
                setShowFavoritesOnly(!showFavoritesOnly);
              }}
            >
              <Heart size={18} className={showFavoritesOnly ? 'fill-current' : ''} />
              <span>{showFavoritesOnly ? 'Ver Todos' : 'Mis Favoritos'}</span>
            </button>
          </div>
        </div>

        {/* Race Selector Chips */}
        <div className="race-chips-row">
          <span className="chips-label"><Filter size={14} /> Razas:</span>
          <div className="chips-scroll">
            {RACES.map((race) => (
              <button
                key={race.id}
                className={`race-chip ${selectedRace === race.id ? 'active' : ''}`}
                onClick={() => handleRaceSelect(race.id)}
              >
                {race.label}
              </button>
            ))}
          </div>
        </div>

        {/* Additional Filters: Gender, Affiliation, Sorting */}
        <div className="dropdown-filters-row">
          <div className="filter-group">
            <label>Género:</label>
            <select
              value={selectedGender}
              onChange={(e) => {
                playScouterBeep();
                setSelectedGender(e.target.value);
              }}
            >
              <option value="">Todos</option>
              <option value="Male">Masculino</option>
              <option value="Female">Femenino</option>
              <option value="Unknown">Desconocido</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Afiliación:</label>
            <select
              value={selectedAffiliation}
              onChange={(e) => {
                playScouterBeep();
                setSelectedAffiliation(e.target.value);
              }}
            >
              <option value="">Todas las afiliaciones</option>
              <option value="Z Fighter">Guerreros Z</option>
              <option value="Army of Frieza">Ejército de Frieza</option>
              <option value="Freelancer">Freelancer / Neutral</option>
              <option value="Red Ribbon">Ejército Red Ribbon</option>
              <option value="Pride Troopers">Pride Troopers</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Ordenar por:</label>
            <select
              value={sortBy}
              onChange={(e) => {
                playClickSound();
                setSortBy(e.target.value);
              }}
            >
              <option value="id-asc">ID (Original)</option>
              <option value="name-asc">Nombre (A - Z)</option>
              <option value="name-desc">Nombre (Z - A)</option>
              <option value="ki-desc">Poder de Ki (Mayor a Menor)</option>
              <option value="ki-asc">Poder de Ki (Menor a Mayor)</option>
            </select>
          </div>

          {(searchTerm || selectedRace || selectedGender || selectedAffiliation || showFavoritesOnly) && (
            <button className="reset-filters-btn" onClick={onResetFilters}>
              <RotateCcw size={14} />
              <span>Limpiar Filtros</span>
            </button>
          )}
        </div>

      </div>
    </section>
  );
}
