import React, { useState, useEffect, useRef } from 'react';

function SearchForm({ onSearch, isLoading }) {
  const [username, setUsername] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isFetchingSuggestions, setIsFetchingSuggestions] = useState(false);
  
  const dropdownRef = useRef(null);
  const debounceTimerRef = useRef(null);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Debounced suggestion fetching
  useEffect(() => {
    const trimmedVal = username.trim();
    
    // Clear suggestions if input is short
    if (trimmedVal.length < 2) {
      setSuggestions([]);
      setIsFetchingSuggestions(false);
      return;
    }

    // Clear existing timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Set new timer
    debounceTimerRef.current = setTimeout(async () => {
      setIsFetchingSuggestions(true);
      try {
        const res = await fetch(
          `https://api.github.com/search/users?q=${encodeURIComponent(trimmedVal)}&per_page=5`
        );
        if (res.ok) {
          const data = await res.json();
          setSuggestions(data.items || []);
        } else {
          setSuggestions([]);
        }
      } catch (err) {
        console.error('Error fetching suggestions:', err);
        setSuggestions([]);
      } finally {
        setIsFetchingSuggestions(false);
      }
    }, 400); // 400ms debounce delay

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [username]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    onSearch(username.trim());
  };

  const handleSuggestionClick = (selectedLogin) => {
    setUsername(selectedLogin);
    setSuggestions([]);
    setShowSuggestions(false);
    onSearch(selectedLogin);
  };

  return (
    <div className="search-container-relative" ref={dropdownRef}>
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
            onChange={(e) => {
              setUsername(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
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

      {/* Auto-suggest Dropdown Overlay */}
      {showSuggestions && username.trim().length >= 2 && (suggestions.length > 0 || isFetchingSuggestions) && (
        <div className="suggestions-dropdown">
          {isFetchingSuggestions ? (
            <div className="dropdown-loading">
              <div className="dropdown-spinner"></div>
              <span>Searching users...</span>
            </div>
          ) : (
            <ul className="suggestions-list">
              {suggestions.map((user) => (
                <li
                  key={user.id}
                  className="suggestion-item"
                  onClick={() => handleSuggestionClick(user.login)}
                >
                  <img
                    src={user.avatar_url}
                    alt={user.login}
                    className="suggestion-avatar"
                  />
                  <span className="suggestion-login">{user.login}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchForm;
