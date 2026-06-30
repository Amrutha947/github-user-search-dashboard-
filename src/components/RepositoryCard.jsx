import React from 'react';

function RepositoryCard({ repo }) {
  const {
    name,
    description,
    stargazers_count,
    language,
    html_url,
  } = repo;

  return (
    <div className="repo-card">
      <div className="repo-card-top">
        <a
          href={html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="repo-name-link"
        >
          {name}
        </a>
        <div className="repo-star-badge">
          <svg viewBox="0 0 24 24" width="12" height="12" className="star-icon">
            <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.21l8.2-1.192z" />
          </svg>
          <span>{stargazers_count.toLocaleString()}</span>
        </div>
      </div>

      <p className="repo-desc-text" title={description || 'No description provided'}>
        {description || 'No description provided.'}
      </p>

      <div className="repo-card-bottom">
        {language ? (
          <div className="repo-language-badge">
            {language}
          </div>
        ) : (
          <div className="repo-language-badge-empty"></div>
        )}
        
        <a
          href={html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="repo-open-link"
        >
          <span>Open repo</span>
          <span className="arrow">→</span>
        </a>
      </div>
    </div>
  );
}

export default RepositoryCard;
