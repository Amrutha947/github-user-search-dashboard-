import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import UserProfile from './components/UserProfile';
import RepositoryList from './components/RepositoryList';
import ErrorMessage from './components/ErrorMessage';
import Loader from './components/Loader';
import './App.css';

function App() {
  // Theme management with persistence
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    // Default to system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  });

  // User search and profile state
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Sync theme to root element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSearch = async (username) => {
    if (!username) {
      setError('Enter a GitHub username.');
      return;
    }

    setIsLoading(true);
    setError(null);
    // Keep current user visible while loading or clear?
    // Clearing matches standard loader transitions
    setUser(null);
    setRepos([]);

    try {
      const userResponse = await fetch(`https://api.github.com/users/${username}`);
      
      if (userResponse.status === 404) {
        setError('User not found. Check the username and try again.');
        setHasSearched(true);
        setIsLoading(false);
        return;
      }
      
      if (userResponse.status === 403) {
        setError('GitHub API rate limit exceeded. Please try again later.');
        setHasSearched(true);
        setIsLoading(false);
        return;
      }

      if (!userResponse.ok) {
        throw new Error('Network error');
      }

      const userData = await userResponse.json();

      // Fetch public repos (default page size up to 100 to get representative top repos)
      const reposResponse = await fetch(
        `https://api.github.com/users/${username}/repos?per_page=100`
      );
      
      let reposData = [];
      if (reposResponse.ok) {
        reposData = await reposResponse.json();
      }

      setUser(userData);
      setRepos(reposData);
      setHasSearched(true);
    } catch (err) {
      setError('Failed to connect to GitHub. Please check your internet connection.');
      setHasSearched(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      
      <main style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <SearchForm onSearch={handleSearch} isLoading={isLoading} />
        
        {/* Error message displays below the search form */}
        <ErrorMessage message={error} />

        {/* Main interactive state panels */}
        {isLoading && <Loader />}

        {!isLoading && !user && !error && !hasSearched && (
          <div className="empty-state-card">
            <h3>Search a username to begin</h3>
            <p>
              Press Enter or tap Search. Results use the public GitHub REST API 
              (unauthenticated requests are rate-limited).
            </p>
          </div>
        )}

        {!isLoading && user && (
          <>
            <UserProfile user={user} />
            <RepositoryList repos={repos} />
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>Assignment 1 — GitHub User Search Dashboard</p>
      </footer>
    </div>
  );
}

export default App;
