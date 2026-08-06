import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { playClickSound } from '../utils/audio';

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  itemsPerPage,
  onItemsPerPageChange,
  totalItems
}) {
  if (totalPages <= 1) return null;

  const pages = [];
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, currentPage + 2);

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  const handlePageClick = (page) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      playClickSound();
      onPageChange(page);
    }
  };

  return (
    <div className="pagination-container">
      <div className="pagination-info">
        Página <strong>{currentPage}</strong> de <strong>{totalPages}</strong> ({totalItems} personajes totales)
      </div>

      <div className="pagination-controls">
        <button
          className="page-btn"
          disabled={currentPage === 1}
          onClick={() => handlePageClick(1)}
          title="Primera página"
        >
          <ChevronsLeft size={16} />
        </button>

        <button
          className="page-btn"
          disabled={currentPage === 1}
          onClick={() => handlePageClick(currentPage - 1)}
          title="Página anterior"
        >
          <ChevronLeft size={16} />
        </button>

        {startPage > 1 && <span className="page-ellipsis">...</span>}

        {pages.map((p) => (
          <button
            key={p}
            className={`page-number-btn ${p === currentPage ? 'active' : ''}`}
            onClick={() => handlePageClick(p)}
          >
            {p}
          </button>
        ))}

        {endPage < totalPages && <span className="page-ellipsis">...</span>}

        <button
          className="page-btn"
          disabled={currentPage === totalPages}
          onClick={() => handlePageClick(currentPage + 1)}
          title="Página siguiente"
        >
          <ChevronRight size={16} />
        </button>

        <button
          className="page-btn"
          disabled={currentPage === totalPages}
          onClick={() => handlePageClick(totalPages)}
          title="Última página"
        >
          <ChevronsRight size={16} />
        </button>
      </div>

      <div className="items-per-page-select">
        <label>Mostrar:</label>
        <select
          value={itemsPerPage}
          onChange={(e) => {
            playClickSound();
            onItemsPerPageChange(Number(e.target.value));
          }}
        >
          <option value={10}>10 por pág</option>
          <option value={20}>20 por pág</option>
          <option value={58}>Todos (58)</option>
        </select>
      </div>
    </div>
  );
}
