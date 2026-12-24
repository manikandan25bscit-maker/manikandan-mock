import React, { useState } from 'react';
import {
  Award,
  Bell,
  BookOpen,
  Flame,
  Gamepad2,
  Home,
  Landmark,
  Menu,
  Settings,
  Sparkles,
  Target,
  Trophy,
  User,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#top', icon: Home },
  { id: 'learn', label: 'Learn', href: '#features', icon: BookOpen },
  { id: 'games', label: 'Play Games', href: '#tracks', icon: Gamepad2 },
  { id: 'challenges', label: 'Daily Challenges', href: '#dashboard', icon: Target },
  { id: 'leaderboard', label: 'Leaderboard', href: '#community', icon: Trophy },
  { id: 'achievements', label: 'Achievements', href: '#dashboard', icon: Award },
  { id: 'profile', label: 'Profile', action: 'profile', icon: User },
  { id: 'settings', label: 'Settings', action: 'settings', icon: Settings },
];

export default function Navbar({
  xp,
  streak,
  unreadCount,
  currentUser,
  onOpenNotifications,
  onOpenLogin,
  onOpenRegister,
  onOpenProfile,
  onStartQuickQuiz,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  const handleNavClick = (item) => {
    setActiveId(item.id);
    setMenuOpen(false);
    if (item.action === 'profile' && onOpenProfile) {
      onOpenProfile();
    } else if (item.action === 'settings' && onOpenProfile) {
      onOpenProfile();
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#top"
          className="brand"
          onClick={() => setActiveId('home')}
        >
          <span className="brand-mark">
            <Landmark size={20} />
          </span>
          <span>Playvia</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            if (item.action) {
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleNavClick(item)}
                >
                  <Icon size={15} />
                  <span>{item.label}</span>
                </button>
              );
            }
            return (
              <a
                key={item.id}
                href={item.href}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleNavClick(item)}
              >
                <Icon size={15} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="nav-stats">
          <span className="stat-pill streak" title="Daily learning streak">
            <Flame size={15} /> {streak}d
          </span>
          <span className="stat-pill xp" title="Civic XP earned">
            <Sparkles size={15} /> {xp} XP
          </span>
          <button
            type="button"
            className="notif-bell-btn"
            aria-label="Open notification centre"
            onClick={onOpenNotifications}
          >
            <Bell size={17} />
            {unreadCount > 0 && <span className="notif-badge-count">{unreadCount}</span>}
          </button>
          {!currentUser && (
            <button className="btn btn-secondary btn-sm" onClick={onOpenLogin}>
              Login
            </button>
          )}
        </div>

        <button
          className="mobile-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          if (item.action) {
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item mobile-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleNavClick(item)}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          }
          return (
            <a
              key={item.id}
              href={item.href}
              className={`nav-item mobile-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => handleNavClick(item)}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </a>
          );
        })}

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.35rem' }}>
          <span className="stat-pill streak">
            <Flame size={14} /> {streak}d streak
          </span>
          <span className="stat-pill xp">
            <Sparkles size={14} /> {xp} XP
          </span>
        </div>

        {!currentUser && (
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
            <button
              className="btn btn-secondary btn-sm"
              style={{ flex: 1 }}
              onClick={() => {
                setMenuOpen(false);
                onOpenLogin();
              }}
            >
              Login
            </button>
            <button
              className="btn btn-primary btn-sm"
              style={{ flex: 1 }}
              onClick={() => {
                setMenuOpen(false);
                onOpenRegister();
              }}
            >
              Register
            </button>
          </div>
        )}
        <button
          className="btn btn-gradient btn-sm"
          onClick={() => {
            setMenuOpen(false);
            onStartQuickQuiz();
          }}
        >
          Start Quick Quiz
        </button>
      </div>
    </header>
  );
}
