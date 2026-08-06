export default function SkeletonCard({ count = 6, viewMode = 'grid' }) {
  return (
    <div className={`skeletons-wrapper ${viewMode === 'list' ? 'list-mode' : ''}`}>
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="skeleton-card">
          <div className="skeleton-image"></div>
          <div className="skeleton-body">
            <div className="skeleton-title"></div>
            <div className="skeleton-tag"></div>
            <div className="skeleton-bar"></div>
            <div className="skeleton-button"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
