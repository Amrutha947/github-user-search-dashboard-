import React from 'react';

function UserProfile({ user }) {
  const {
    avatar_url,
    name,
    login,
    bio,
    location,
    followers,
    following,
    public_repos,
    html_url,
  } = user;

  return (
    <section className="profile-card">
      {/* Top Gradient Banner */}
      <div className="profile-banner"></div>

      <div className="profile-content">
        {/* Avatar and Action Header */}
        <div className="profile-header-row">
          <div className="profile-avatar-wrapper">
            <img
              src={avatar_url}
              alt={`${name || login}'s avatar`}
              className="profile-avatar-squircle"
            />
          </div>
          <div className="profile-action-wrapper">
            <a
              href={html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="github-btn"
            >
              <span>View on GitHub</span>
            </a>
          </div>
        </div>

        {/* Name and Bio Section */}
        <div className="profile-details">
          <div className="profile-names">
            <h2 className="profile-full-name">{name || login}</h2>
            <a
              href={html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-username-link"
            >
              @{login}
            </a>
          </div>
          
          {bio ? (
            <p className="profile-bio-text">{bio}</p>
          ) : (
            <p className="profile-bio-text placeholder-bio">This user has no bio.</p>
          )}

          {location && (
            <div className="profile-location">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{location}</span>
            </div>
          )}
        </div>

        {/* 4 Stats Cards Grid */}
        <div className="profile-stats-grid">
          <div className="stat-card">
            <span className="stat-card-label">Followers</span>
            <span className="stat-card-val">{followers.toLocaleString()}</span>
          </div>
          <div className="stat-card">
            <span className="stat-card-label">Following</span>
            <span className="stat-card-val">{following.toLocaleString()}</span>
          </div>
          <div className="stat-card">
            <span className="stat-card-label">Public Repos</span>
            <span className="stat-card-val">{public_repos.toLocaleString()}</span>
          </div>
          <div className="stat-card">
            <span className="stat-card-label">Username</span>
            <span className="stat-card-val username-val">{login}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UserProfile;
