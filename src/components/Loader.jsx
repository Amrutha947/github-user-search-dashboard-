import React from 'react';

function Loader() {
  return (
    <div className="loader-card">
      <div className="spinner" role="status" aria-label="loading"></div>
      <p className="loader-text">Fetching from GitHub...</p>
    </div>
  );
}

export default Loader;
