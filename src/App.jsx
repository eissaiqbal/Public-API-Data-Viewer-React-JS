import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UserCard from './components/UserCard';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'light';
  });
  const [useFallback, setUseFallback] = useState(false);

  // Apply Theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Fetch Logic (Axios Primary, Fetch Fallback)
  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        let data;
        if (useFallback) {
          // Fallback: Native Fetch
          console.log('Using Fallback: Native Fetch');
          const response = await fetch(API_URL, { signal: controller.signal });
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          data = await response.json();
        } else {
          // Primary: Axios
          console.log('Using Primary: Axios');
          const response = await axios.get(API_URL, {
            signal: controller.signal,
            timeout: 10000,
          });
          data = response.data;
        }

        setUsers(data);
      } catch (err) {
        console.error('Fetch Error:', err);
        if (err.name === 'AbortError') return;
        
        setError('Failed to load data. You can try the alternative method.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [useFallback]);

  // Trigger Fallback Recovery
  const handleFallbackRetry = () => {
    setUseFallback(true);
    setLoading(true);
  };

  // Reset to Primary
  const handlePrimaryRetry = () => {
    setUseFallback(false);
    setLoading(true);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <div className="title-section">
            <h1>Public API Data Viewer</h1>
          </div>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <main className="content-area">
        {loading && (
          <div className="state-message loading">
            <div className="spinner"></div>
            <p>Loading users...</p>
          </div>
        )}

        {error && (
          <div className="state-message error">
            <div className="error-icon">⚠️</div>
            <h3>Connection Issue</h3>
            <p>{error}</p>
            <div className="action-buttons">
              {!useFallback ? (
                <button className="btn-fallback" onClick={handleFallbackRetry}>
                   Try Alternative Method (Fetch)
                </button>
              ) : (
                <button className="btn-primary" onClick={handlePrimaryRetry}>
                   Switch Back to Axios
                </button>
              )}
              <button className="btn-reload" onClick={() => window.location.reload()}>
                 Full Reload
              </button>
            </div>
          </div>
        )}

        {!loading && !error && users.length > 0 && (
          <>
            <div className="stats-bar">
              <span className="stat-item">
                <span className="stat-icon"></span>
                <span>{users.length} Users Loaded</span>
              </span>
              <span className="stat-item">
                <span className="stat-icon">{useFallback}</span>
                <span>{useFallback ? 'Fallback Mode' : 'Axios Mode'}</span>
              </span>
            </div>
            <div className="users-grid">
              {users.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>Built with React</p>
      </footer>
    </div>
  );
}

export default App;