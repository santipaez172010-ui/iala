import { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import SearchFilters from './components/SearchFilters';
import CharacterCard from './components/CharacterCard';
import CharacterModal from './components/CharacterModal';
import VersusModal from './components/VersusModal';
import Pagination from './components/Pagination';
import SkeletonCard from './components/SkeletonCard';
import { getAllCharacters, getCharacters } from './services/dragonBallApi';
import { parseKiValue } from './utils/formatters';
import { RefreshCw, AlertTriangle, Sparkles, Frown } from 'lucide-react';
import './App.css';

export default function App() {
  const [allCharacters, setAllCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRace, setSelectedRace] = useState('');
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedAffiliation, setSelectedAffiliation] = useState('');
  const [sortBy, setSortBy] = useState('id-asc');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Modals & Selections
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [versusList, setVersusList] = useState([]);
  const [isVersusOpen, setIsVersusOpen] = useState(false);

  // Favorites state loaded from localStorage
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('dbz_favorites');
      return saved ? JSON.parse(saved) : [1, 2]; // Goku & Vegeta by default
    } catch {
      return [1, 2];
    }
  });

  // Save favorites to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('dbz_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error('Failed to save favorites to localStorage', e);
    }
  }, [favorites]);

  // Initial Fetch of all characters (up to 60 for full client-side power)
  const fetchCharacters = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllCharacters(60);
      setAllCharacters(data);
    } catch (err) {
      console.error('Error loading characters:', err);
      setError('No se pudieron cargar los personajes desde la API de Dragon Ball. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  // Reset page when any filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedRace, selectedGender, selectedAffiliation, sortBy, showFavoritesOnly, itemsPerPage]);

  // Filter & Sort characters list
  const filteredCharacters = useMemo(() => {
    let result = [...allCharacters];

    // Filter by Search Term
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter(c => c.name.toLowerCase().includes(term));
    }

    // Filter by Race
    if (selectedRace) {
      result = result.filter(c => c.race && c.race.toLowerCase() === selectedRace.toLowerCase());
    }

    // Filter by Gender
    if (selectedGender) {
      result = result.filter(c => c.gender && c.gender.toLowerCase() === selectedGender.toLowerCase());
    }

    // Filter by Affiliation
    if (selectedAffiliation) {
      result = result.filter(c => c.affiliation && c.affiliation.toLowerCase().includes(selectedAffiliation.toLowerCase()));
    }

    // Filter Favorites
    if (showFavoritesOnly) {
      result = result.filter(c => favorites.includes(c.id));
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'name-desc') {
        return b.name.localeCompare(a.name);
      }
      if (sortBy === 'ki-desc') {
        return parseKiValue(b.ki) - parseKiValue(a.ki);
      }
      if (sortBy === 'ki-asc') {
        return parseKiValue(a.ki) - parseKiValue(b.ki);
      }
      // default: id-asc
      return a.id - b.id;
    });

    return result;
  }, [allCharacters, searchTerm, selectedRace, selectedGender, selectedAffiliation, showFavoritesOnly, favorites, sortBy]);

  // Pagination slicing
  const totalItems = filteredCharacters.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;

  const paginatedCharacters = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredCharacters.slice(start, start + itemsPerPage);
  }, [filteredCharacters, currentPage, itemsPerPage]);

  // Toggle Favorite
  const handleToggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  // Toggle Versus selection (max 2)
  const handleToggleVersus = (character) => {
    setVersusList(prev => {
      const exists = prev.some(c => c.id === character.id);
      if (exists) {
        return prev.filter(c => c.id !== character.id);
      }
      if (prev.length >= 2) {
        // Replace second item if 2 are already selected
        return [prev[0], character];
      }
      return [...prev, character];
    });
  };

  const handleRemoveFromVersus = (id) => {
    setVersusList(prev => prev.filter(c => c.id !== id));
  };

  // Navigation inside Character Detail Modal
  const handleNavigateModal = (direction) => {
    if (!selectedCharacter || filteredCharacters.length === 0) return;
    const currentIndex = filteredCharacters.findIndex(c => c.id === selectedCharacter.id);
    if (currentIndex === -1) return;

    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % filteredCharacters.length;
    } else {
      nextIndex = (currentIndex - 1 + filteredCharacters.length) % filteredCharacters.length;
    }
    setSelectedCharacter(filteredCharacters[nextIndex]);
  };

  // Reset Filters
  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedRace('');
    setSelectedGender('');
    setSelectedAffiliation('');
    setSortBy('id-asc');
    setShowFavoritesOnly(false);
  };

  return (
    <div className="dbz-app">
      {/* Dynamic Animated Ki Particles Background */}
      <div className="ki-particles-bg">
        <div className="particle p1"></div>
        <div className="particle p2"></div>
        <div className="particle p3"></div>
        <div className="particle p4"></div>
      </div>

      {/* Main Header Component */}
      <Header 
        totalItems={allCharacters.length} 
        favoritesCount={favorites.length}
        versusCount={versusList.length}
        onOpenVersus={() => setIsVersusOpen(true)}
      />

      {/* Search & Filter Controls Component */}
      <SearchFilters 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedRace={selectedRace}
        setSelectedRace={setSelectedRace}
        selectedGender={selectedGender}
        setSelectedGender={setSelectedGender}
        selectedAffiliation={selectedAffiliation}
        setSelectedAffiliation={setSelectedAffiliation}
        sortBy={sortBy}
        setSortBy={setSortBy}
        viewMode={viewMode}
        setViewMode={setViewMode}
        showFavoritesOnly={showFavoritesOnly}
        setShowFavoritesOnly={setShowFavoritesOnly}
        onResetFilters={handleResetFilters}
      />

      {/* Main Content Area */}
      <main className="main-content-area">
        <div className="content-container">
          
          {/* Results Summary Header */}
          <div className="results-meta-bar">
            <span className="results-count">
              Mostrando <strong>{paginatedCharacters.length}</strong> de <strong>{totalItems}</strong> personajes encontrados
            </span>
            {showFavoritesOnly && (
              <span className="active-filter-badge">
                <Sparkles size={14} /> Filtro Favoritos Activo
              </span>
            )}
          </div>

          {/* Loading State */}
          {loading && <SkeletonCard count={itemsPerPage === 58 ? 12 : itemsPerPage} viewMode={viewMode} />}

          {/* Error State */}
          {!loading && error && (
            <div className="error-container">
              <AlertTriangle className="error-icon" size={48} />
              <h3>¡Error de Conexión Scouter!</h3>
              <p>{error}</p>
              <button className="retry-btn" onClick={fetchCharacters}>
                <RefreshCw size={18} /> Reintentar Carga
              </button>
            </div>
          )}

          {/* Empty Search / Filter Results State */}
          {!loading && !error && paginatedCharacters.length === 0 && (
            <div className="empty-results-container">
              <Frown size={48} className="empty-icon" />
              <h3>No se encontraron personajes</h3>
              <p>Ningún personaje coincide con tus criterios de búsqueda o filtros seleccionados.</p>
              <button className="reset-btn" onClick={handleResetFilters}>
                Restablecer todos los filtros
              </button>
            </div>
          )}

          {/* Character Cards Grid or List View */}
          {!loading && !error && paginatedCharacters.length > 0 && (
            <div className={`characters-container ${viewMode === 'list' ? 'list-layout' : 'grid-layout'}`}>
              {paginatedCharacters.map((char) => (
                <CharacterCard
                  key={char.id}
                  character={char}
                  isFavorite={favorites.includes(char.id)}
                  onToggleFavorite={handleToggleFavorite}
                  isVersusSelected={versusList.some(v => v.id === char.id)}
                  onToggleVersus={handleToggleVersus}
                  onSelectCharacter={setSelectedCharacter}
                  viewMode={viewMode}
                />
              ))}
            </div>
          )}

          {/* Bottom Pagination Component */}
          {!loading && !error && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              itemsPerPage={itemsPerPage}
              onItemsPerPageChange={setItemsPerPage}
              totalItems={totalItems}
            />
          )}

        </div>
      </main>

      {/* Character Detail Scouter Modal */}
      {selectedCharacter && (
        <CharacterModal
          characterSummary={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
          isFavorite={favorites.includes(selectedCharacter.id)}
          onToggleFavorite={handleToggleFavorite}
          isVersusSelected={versusList.some(v => v.id === selectedCharacter.id)}
          onToggleVersus={handleToggleVersus}
          onNavigateNext={() => handleNavigateModal('next')}
          onNavigatePrev={() => handleNavigateModal('prev')}
        />
      )}

      {/* Versus Battle Simulator Modal */}
      {isVersusOpen && (
        <VersusModal
          selectedList={versusList}
          onClose={() => setIsVersusOpen(false)}
          onRemoveFromVersus={handleRemoveFromVersus}
        />
      )}

      {/* Footer Branding */}
      <footer className="dbz-footer">
        <p>Dragon Ball Universe Explorer • Impulsado por <a href="https://dragonball-api.com" target="_blank" rel="noreferrer">dragonball-api.com</a></p>
      </footer>
    </div>
  );
}
