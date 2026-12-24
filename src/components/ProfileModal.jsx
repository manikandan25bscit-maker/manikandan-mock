import React, { useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Edit3,
  Mail,
  Sparkles,
  Trophy,
  User,
  X,
} from 'lucide-react';
import { BADGE_DEFS, CIVIC_TRACKS } from '../data/civicData.js';

const AVATAR_COLORS = ['#3b5bdb', '#0ca678', '#e67700', '#7048e8', '#c2255c'];

export default function ProfileModal({
  user,
  xp,
  completedIds,
  onClose,
  onSaveProfile,
}) {
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState(user?.fullName || 'Civic Learner');
  const [username, setUsername] = useState(user?.username || 'citizen_01');
  const [email, setEmail] = useState(user?.email || 'citizen@playvia.org');
  const [avatarColor, setAvatarColor] = useState(user?.avatarColor || '#3b5bdb');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '');
  const [error, setError] = useState('');

  const level = Math.floor(xp / 200) + 1;
  const levelProgress = Math.min(100, Math.round(((xp % 200) / 200) * 100));
  const initials = (fullName || username || 'CL')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleSave = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !username.trim() || !email.trim()) {
      setError('Full name, username, and email are required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onSaveProfile({
      fullName: fullName.trim(),
      username: username.trim(),
      email: email.trim(),
      avatarColor,
      avatarUrl: avatarUrl.trim(),
    });
    setEditing(false);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-title"
    >
      <div className="modal profile-modal">
        <div className="modal-header">
          <h2 id="profile-title" style={{ fontSize: '1.25rem' }}>
            Civic Profile
          </h2>
          <button className="close-btn" aria-label="Close profile" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Profile Header */}
        <div className="profile-header-card">
          <div
            className="profile-avatar-lg"
            style={{ background: avatarColor }}
          >
            {avatarUrl ? (
              <img src={avatarUrl} alt={fullName} />
            ) : (
              <span>{initials}</span>
            )}
          </div>
          <div className="profile-identity">
            <h3>{fullName}</h3>
            <p className="profile-meta-line">
              <User size={14} /> @{username}
            </p>
            <p className="profile-meta-line">
              <Mail size={14} /> {email}
            </p>
          </div>
          {!editing && (
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setEditing(true)}
            >
              <Edit3 size={14} /> Edit
            </button>
          )}
        </div>

        {editing ? (
          <form className="register-form" onSubmit={handleSave} style={{ marginTop: '1rem' }}>
            {error && (
              <div className="auth-error-banner" role="alert">
                {error}
              </div>
            )}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="prof-name">Full Name</label>
                <input
                  id="prof-name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="prof-user">Username</label>
                <input
                  id="prof-user"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="prof-email">Email</label>
              <input
                id="prof-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="prof-avatar">Profile Picture URL (optional)</label>
              <input
                id="prof-avatar"
                type="url"
                placeholder="https://example.com/avatar.png"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Avatar Color</label>
              <div className="color-swatches">
                {AVATAR_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`swatch ${avatarColor === c ? 'active' : ''}`}
                    style={{ background: c }}
                    aria-label={`Select color ${c}`}
                    onClick={() => setAvatarColor(c)}
                  >
                    {avatarColor === c && <Check size={14} color="#fff" />}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.65rem', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary btn-sm">
                Save Changes
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Stats Row */}
            <div className="profile-stats-grid">
              <div className="profile-stat-box">
                <Sparkles size={18} style={{ color: 'var(--primary)' }} />
                <div className="profile-stat-val">{xp}</div>
                <div className="profile-stat-label">Total Points</div>
              </div>
              <div className="profile-stat-box">
                <CheckCircle2 size={18} style={{ color: 'var(--emerald)' }} />
                <div className="profile-stat-val">
                  {completedIds.length}/{CIVIC_TRACKS.length}
                </div>
                <div className="profile-stat-label">Completed Games</div>
              </div>
              <div className="profile-stat-box">
                <Trophy size={18} style={{ color: 'var(--amber)' }} />
                <div className="profile-stat-val">Lvl {level}</div>
                <div className="profile-stat-label">Current Level</div>
              </div>
            </div>

            {/* Learning Progress */}
            <div className="profile-section">
              <div className="progress-meta" style={{ marginBottom: '0.35rem' }}>
                <strong style={{ color: 'var(--text)' }}>Learning Progress</strong>
                <span>{levelProgress}% to Level {level + 1}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${levelProgress}%` }} />
              </div>
              <div className="track-progress-list">
                {CIVIC_TRACKS.map((t) => {
                  const done = completedIds.includes(t.id);
                  return (
                    <div key={t.id} className="track-progress-item">
                      <span>{t.title}</span>
                      <span className={`track-status ${done ? 'done' : ''}`}>
                        {done ? 'Completed' : 'In Progress'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Badges */}
            <div className="profile-section">
              <strong style={{ fontSize: '0.92rem' }}>Earned Badges</strong>
              <div className="badges-grid">
                {BADGE_DEFS.map((b) => {
                  const unlocked = xp >= b.minXp;
                  return (
                    <div key={b.id} className={`badge-item ${unlocked ? '' : 'locked'}`}>
                      <Award
                        size={16}
                        style={{ color: unlocked ? 'var(--amber)' : 'var(--text-muted)' }}
                      />
                      <span>{b.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
