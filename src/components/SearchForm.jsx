import React, { useState } from 'react';

function SearchForm({ onSearch, isLoading }) {
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(username.trim());
  };

  return (
    <form className="search-card" onSubmit={handleSubmit}>
      <label htmlFor="username-input" className="search-label">
        GitHub username
      </label>
      <div className="search-field-container">
        <input
          id="username-input"
          type="text"
          className="search-input"
          placeholder="e.g. facebook"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={isLoading}
          autoComplete="off"
        />
        <button
          type="submit"
          className="search-button"
          disabled={isLoading}
        >
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </div>
    </form>
  );
}

export default SearchForm;
