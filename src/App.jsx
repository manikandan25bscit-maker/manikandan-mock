import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Dashboard from './components/Dashboard.jsx';
import SearchHub from './components/SearchHub.jsx';
import CivicCategories from './components/CivicCategories.jsx';
import Features from './components/Features.jsx';
import TrackCard from './components/TrackCard.jsx';
import QuizModal from './components/QuizModal.jsx';
import LearningMaterialModal from './components/LearningMaterialModal.jsx';
import LoginModal from './components/LoginModal.jsx';
import ProfileModal from './components/ProfileModal.jsx';
import NotificationModal, { INITIAL_NOTIFICATIONS } from './components/NotificationModal.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';
import RegisterModal from './components/RegisterModal.jsx';
import ScenarioGame from './components/ScenarioGame.jsx';
import TrueFalseGame from './components/TrueFalseGame.jsx';
import MatchingGame from './components/MatchingGame.jsx';
import TimedChallenge from './components/TimedChallenge.jsx';
import AnalyticsSection from './components/AnalyticsSection.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import Footer from './components/Footer.jsx';
import { CIVIC_TRACKS } from './data/civicData.js';

const CATEGORIES = ['All', 'Rights', 'Democracy', 'Community', 'Media'];

export default function App() {
  const [xp, setXp] = useState(() => Number(localStorage.getItem('playvia_xp')) || 140);
  const [streak] = useState(3);
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('playvia_completed')) || [];
    } catch {
      return [];
    }
  });
  const [category, setCategory] = useState('All');
  const [activeTrack, setActiveTrack] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [activities, setActivities] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem('playvia_activities')) || [
          { text: 'Joined Playvia Civic Learning', time: 'Just now' },
          { text: 'Earned 140 starter XP', time: 'Today' },
        ]
      );
    } catch {
      return [
        { text: 'Joined Playvia Civic Learning', time: 'Just now' },
        { text: 'Earned 140 starter XP', time: 'Today' },
      ];
    }
  });
  const [xpToast, setXpToast] = useState(null);
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('playvia_user')) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem('playvia_xp', String(xp));
  }, [xp]);

  useEffect(() => {
    localStorage.setItem('playvia_completed', JSON.stringify(completedIds));
  }, [completedIds]);

  useEffect(() => {
    localStorage.setItem('playvia_activities', JSON.stringify(activities.slice(0, 12)));
  }, [activities]);

  const filteredTracks =
    category === 'All'
      ? CIVIC_TRACKS
      : CIVIC_TRACKS.filter((t) => t.category === category);

  const handleEarnXp = (amount, activityText) => {
    if (!amount || amount <= 0) return;
    setXp((prev) => prev + amount);
    if (activityText) {
      setActivities((prev) => [{ text: activityText, time: 'Just now' }, ...prev]);
    }
    setXpToast({ amount, text: activityText || 'Civic XP earned!' });
    setTimeout(() => setXpToast(null), 2800);
  };

  const handleQuizComplete = (trackId, earnedXp) => {
    const track = CIVIC_TRACKS.find((t) => t.id === trackId);
    handleEarnXp(earnedXp, `Completed ${track?.title || 'Civic Quiz'} (+${earnedXp} XP)`);
    setCompletedIds((prev) => (prev.includes(trackId) ? prev : [...prev, trackId]));
  };

  const handleQuickQuiz = () => {
    const nextTrack = CIVIC_TRACKS.find((t) => !completedIds.includes(t.id)) || CIVIC_TRACKS[0];
    setActiveTrack(nextTrack);
  };

  return (
    <>
      <Navbar
        xp={xp}
        streak={streak}
        unreadCount={notifications.filter((n) => !n.read).length}
        currentUser={currentUser}
        onOpenNotifications={() => setShowNotifications(true)}
        onOpenLogin={() => setShowLogin(true)}
        onOpenRegister={() => setShowRegister(true)}
        onOpenProfile={() => setShowProfile(true)}
        onStartQuickQuiz={handleQuickQuiz}
      />

      <main>
        <Hero
          xp={xp}
          completedCount={completedIds.length}
          totalTracks={CIVIC_TRACKS.length}
          onStartQuickQuiz={handleQuickQuiz}
        />

        <Dashboard
          user={currentUser}
          xp={xp}
          streak={streak}
          completedIds={completedIds}
          activities={activities}
          onEarnXp={handleEarnXp}
          onStartTrack={setActiveTrack}
          onOpenProfile={() => setShowProfile(true)}
        />

        <SearchHub
          onStartTrack={setActiveTrack}
          onOpenMaterial={setActiveCategory}
        />

        <Features />

        <CivicCategories onOpenMaterial={setActiveCategory} />

        <section className="section" id="tracks">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Learning Tracks</h2>
                <p>Pick a civic topic, test your knowledge, and earn XP.</p>
              </div>
              <div className="filter-tabs" role="tablist" aria-label="Filter tracks by category">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={category === cat}
                    className={`tab-btn ${category === cat ? 'active' : ''}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="tracks-grid">
              {filteredTracks.map((track) => (
                <TrackCard
                  key={track.id}
                  track={track}
                  completed={completedIds.includes(track.id)}
                  onStart={setActiveTrack}
                />
              ))}
            </div>
          </div>
        </section>

        <TrueFalseGame onEarnXp={handleEarnXp} />

        <MatchingGame onEarnXp={handleEarnXp} />

        <TimedChallenge onEarnXp={handleEarnXp} />

        <AnalyticsSection xp={xp} completedIds={completedIds} />

        <section className="section">
          <div className="container split-grid">
            <ScenarioGame onEarnXp={handleEarnXp} />
            <Leaderboard xp={xp} user={currentUser} />
          </div>
        </section>
      </main>

      <Footer onOpenAdmin={() => setShowAdmin(true)} />

      {showAdmin && <AdminDashboard onClose={() => setShowAdmin(false)} />}

      {activeCategory && (
        <LearningMaterialModal
          category={activeCategory}
          onClose={() => setActiveCategory(null)}
          onStartQuiz={setActiveTrack}
          onMarkLearned={(title) =>
            handleEarnXp(15, `Completed learning material: ${title} (+15 XP)`)
          }
        />
      )}

      {xpToast && (
        <div className="xp-toast" role="status" aria-live="polite">
          <strong>+{xpToast.amount} XP</strong>
          <span>{xpToast.text}</span>
        </div>
      )}

      {activeTrack && (
        <QuizModal
          track={activeTrack}
          onClose={() => setActiveTrack(null)}
          onComplete={handleQuizComplete}
        />
      )}

      {showNotifications && (
        <NotificationModal
          notifications={notifications}
          onToggleRead={(id) =>
            setNotifications((prev) =>
              prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
            )
          }
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
          onClose={() => setShowNotifications(false)}
        />
      )}

      {showProfile && (
        <ProfileModal
          user={currentUser}
          xp={xp}
          completedIds={completedIds}
          onClose={() => setShowProfile(false)}
          onSaveProfile={(updated) => {
            setCurrentUser(updated);
            localStorage.setItem('playvia_user', JSON.stringify(updated));
          }}
        />
      )}

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLoginSuccess={(user, remember) => {
            setCurrentUser(user);
            if (remember) {
              localStorage.setItem('playvia_user', JSON.stringify(user));
            }
          }}
          onSwitchToRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      )}

      {showRegister && (
        <RegisterModal
          onClose={() => setShowRegister(false)}
          onRegistered={(user) => {
            setCurrentUser(user);
            localStorage.setItem('playvia_user', JSON.stringify(user));
          }}
        />
      )}
    </>
  );
}
