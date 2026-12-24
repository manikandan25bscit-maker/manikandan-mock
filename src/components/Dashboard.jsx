import React, { useMemo, useState } from 'react';
import {
  Activity,
  Award,
  CheckCircle2,
  Circle,
  Flame,
  Gamepad2,
  Gift,
  Play,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { BADGE_DEFS, CIVIC_TRACKS } from '../data/civicData.js';

const DAILY_CHALLENGES = [
  { id: 'dc-1', title: 'Complete 1 Civic Quiz', reward: 30 },
  { id: 'dc-2', title: 'Solve a Neighborhood Dilemma', reward: 25 },
  { id: 'dc-3', title: 'Review Your Civic Passport', reward: 15 },
];

export default function Dashboard({
  user,
  xp,
  streak,
  completedIds,
  activities,
  onEarnXp,
  onStartTrack,
  onOpenProfile,
}) {
  const [claimedIds, setClaimedIds] = useState([]);
  const [dailyAnswered, setDailyAnswered] = useState(null);
  const [bonusClaimed, setBonusClaimed] = useState(false);

  const dailyQuestion = useMemo(() => {
    const allQ = [];
    CIVIC_TRACKS.forEach((t) => t.questions.forEach((q) => allQ.push({ ...q, topic: t.category })));
    const daySeed = new Date().getDate();
    return allQ[daySeed % allQ.length];
  }, []);

  const level = Math.floor(xp / 200) + 1;
  const levelProgress = Math.min(100, Math.round(((xp % 200) / 200) * 100));
  const completionPct = Math.round((completedIds.length / CIVIC_TRACKS.length) * 100);
  const displayName = user?.fullName || user?.username || 'Citizen';
  const allDailyDone = claimedIds.length === DAILY_CHALLENGES.length;

  const handleClaim = (challenge) => {
    if (claimedIds.includes(challenge.id)) return;
    setClaimedIds((prev) => [...prev, challenge.id]);
    onEarnXp(challenge.reward, `Completed daily challenge: ${challenge.title}`);
  };

  const handleDailyQuiz = (idx) => {
    if (dailyAnswered !== null) return;
    setDailyAnswered(idx);
    if (idx === dailyQuestion.answer) {
      onEarnXp(25, 'Answered Daily Civic Question correctly (+25 Bonus XP)');
    }
  };

  const handleBonusClaim = () => {
    if (!allDailyDone || bonusClaimed) return;
    setBonusClaimed(true);
    onEarnXp(50, 'Claimed Daily Streak Bonus Reward (+50 XP)');
  };

  return (
    <section className="section dashboard-section" id="dashboard">
      <div className="container">
        {/* Welcome Banner */}
        <div className="dash-welcome">
          <div>
            <span className="hero-eyebrow" style={{ marginBottom: '0.5rem' }}>
              <Sparkles size={13} /> Playvia Dashboard
            </span>
            <h2>Welcome back, {displayName}!</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              You&apos;re on a <strong>{streak}-day streak</strong>. Complete today&apos;s civic
              challenges for bonus XP!
            </p>
          </div>
          <div className="dash-kpis">
            <div className="kpi-card">
              <Trophy size={18} style={{ color: 'var(--amber)' }} />
              <div>
                <div className="kpi-val">Level {level}</div>
                <div className="kpi-lbl">{levelProgress}% to next</div>
              </div>
            </div>
            <div className="kpi-card">
              <Sparkles size={18} style={{ color: 'var(--primary)' }} />
              <div>
                <div className="kpi-val">{xp} XP</div>
                <div className="kpi-lbl">Total Points</div>
              </div>
            </div>
            <div className="kpi-card">
              <Flame size={18} style={{ color: 'var(--rose)' }} />
              <div>
                <div className="kpi-val">{streak} Days</div>
                <div className="kpi-lbl">Active Streak</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="dash-grid">
          {/* Daily Challenges */}
          <div className="panel">
            <div className="dash-card-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Target size={18} style={{ color: 'var(--emerald)' }} />
                <h3>Daily Challenges &amp; Rewards</h3>
              </div>
              <span className="track-badge">
                {claimedIds.length}/{DAILY_CHALLENGES.length} Done
              </span>
            </div>
            <div className="challenge-list">
              {DAILY_CHALLENGES.map((ch) => {
                const done = claimedIds.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    className={`challenge-item ${done ? 'done' : ''}`}
                    onClick={() => handleClaim(ch)}
                    disabled={done}
                  >
                    <span className="challenge-left">
                      {done ? (
                        <CheckCircle2 size={18} style={{ color: 'var(--emerald)' }} />
                      ) : (
                        <Circle size={18} style={{ color: 'var(--text-muted)' }} />
                      )}
                      <span>{ch.title}</span>
                    </span>
                    <span className="xp-tag">{done ? 'Claimed' : `+${ch.reward} XP`}</span>
                  </button>
                );
              })}
            </div>

            <div style={{ marginTop: '0.85rem' }}>
              <button
                type="button"
                className={`btn ${allDailyDone && !bonusClaimed ? 'btn-gradient' : 'btn-secondary'} btn-sm`}
                style={{ width: '100%' }}
                disabled={!allDailyDone || bonusClaimed}
                onClick={handleBonusClaim}
              >
                <Gift size={15} />
                {bonusClaimed
                  ? 'Daily Bonus Claimed!'
                  : allDailyDone
                  ? 'Claim +50 Bonus XP'
                  : 'Complete all 3 for +50 Bonus XP'}
              </button>
            </div>
          </div>

          {/* Question of the Day */}
          <div className="panel">
            <div className="dash-card-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={18} style={{ color: 'var(--amber)' }} />
                <h3>Question of the Day</h3>
              </div>
              <span className="track-badge">{dailyQuestion.topic} · +25 XP</span>
            </div>
            <p style={{ fontWeight: 600, fontSize: '0.94rem', marginBottom: '0.85rem' }}>
              {dailyQuestion.q}
            </p>
            <div className="choice-list">
              {dailyQuestion.options.slice(0, 4).map((opt, idx) => {
                let cls = '';
                if (dailyAnswered !== null) {
                  if (idx === dailyQuestion.answer) cls = 'correct';
                  else if (idx === dailyAnswered) cls = 'wrong';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={`choice-btn ${cls}`}
                    style={{ padding: '0.6rem 0.85rem', fontSize: '0.85rem' }}
                    disabled={dailyAnswered !== null}
                    onClick={() => handleDailyQuiz(idx)}
                  >
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Available Games Quick Launch */}
          <div className="panel">
            <div className="dash-card-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Gamepad2 size={18} style={{ color: 'var(--primary)' }} />
                <h3>Available Games</h3>
              </div>
              <a href="#tracks" className="link-btn">
                View all
              </a>
            </div>
            <div className="mini-games-list">
              {CIVIC_TRACKS.slice(0, 3).map((track) => {
                const done = completedIds.includes(track.id);
                return (
                  <div key={track.id} className="mini-game-row">
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{track.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {track.duration} · +{track.xp} XP
                      </div>
                    </div>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => onStartTrack(track)}
                    >
                      <Play size={13} /> {done ? 'Replay' : 'Play'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Activities & Badges */}
          <div className="panel">
            <div className="dash-card-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Activity size={18} style={{ color: 'var(--amber)' }} />
                <h3>Recent Activities</h3>
              </div>
              {onOpenProfile && (
                <button className="link-btn" onClick={onOpenProfile}>
                  Profile
                </button>
              )}
            </div>
            <ul className="activity-list" style={{ marginBottom: '1rem' }}>
              {activities.slice(0, 3).map((act, idx) => (
                <li key={idx} className="activity-item">
                  <span className="activity-dot" />
                  <div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 500 }}>{act.text}</div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{act.time}</div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="badges-grid" style={{ marginTop: 0 }}>
              {BADGE_DEFS.slice(0, 4).map((b) => {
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
        </div>
      </div>
    </section>
  );
}
