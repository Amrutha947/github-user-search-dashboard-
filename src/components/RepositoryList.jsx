import React, { useState, useMemo } from 'react';
import RepositoryCard from './RepositoryCard';

function RepositoryList({ repos }) {
  const [visibleCount, setVisibleCount] = useState(5);

  // Sort repositories by stargazers count descending
  const sortedRepos = useMemo(() => {
    return [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count);
  }, [repos]);

  const visibleRepos = useMemo(() => {
    return sortedRepos.slice(0, visibleCount);
  }, [sortedRepos, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  const getSubtitle = () => {
    if (visibleCount === 5) {
      return 'Showing up to five highest-starred public repos.';
    }
    return `Showing up to ${Math.min(visibleCount, sortedRepos.length)} highest-starred public repos.`;
  };

  if (!repos || repos.length === 0) {
    return (
      <section className="repos-section">
        <h3 className="section-title">Top repositories by stars</h3>
        <p className="section-subtitle">No public repositories found for this user.</p>
      </section>
    );
  }

  // Calculate progress percentage for loaded repos
  const progressPercent = Math.min((visibleCount / sortedRepos.length) * 100, 100);

  return (
    <section className="repos-section">
      <div className="section-header-row">
        <div className="section-title-container">
          <h3 className="section-title">Top repositories by stars</h3>
          <p className="section-subtitle">{getSubtitle()}</p>
        </div>
        
        {/* Visual Progress Stats */}
        <div className="repos-progress-stats">
          <span>{Math.min(visibleCount, sortedRepos.length)} / {sortedRepos.length} Repos</span>
        </div>
      </div>

      {/* Sleek Progress Bar Indicator */}
      <div className="repos-progress-track">
        <div 
          className="repos-progress-bar" 
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>

      <div className="repos-grid">
        {visibleRepos.map((repo) => (
          <RepositoryCard key={repo.id} repo={repo} />
        ))}
      </div>

      {visibleCount < sortedRepos.length && (
        <div className="load-more-container">
          <button className="load-more-btn" onClick={handleLoadMore}>
            Load More
          </button>
        </div>
      )}
    </section>
  );
}

export default RepositoryList;
