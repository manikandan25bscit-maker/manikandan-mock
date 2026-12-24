import React, { useState } from 'react';
import { Award, Trophy } from 'lucide-react';
import { BADGE_DEFS } from '../data/civicData.js';

const BOARDS = {
  daily: [
    { name: 'Ananya R.', initials: 'AR', xp: 180 },
    { name: 'Karthik M.', initials: 'KM', xp: 150 },
    { name: 'Meera S.', initials: 'MS', xp: 110 },
    { name: 'David L.', initials: 'DL', xp: 85 },
  ],
  weekly: [
    { name: 'Karthik M.', initials: 'KM', xp: 520 },
    { name: 'Ananya R.', initials: 'AR', xp: 490 },
    { name: 'Meera S.', initials: 'MS', xp: 340 },
    { name: 'David L.', initials: 'DL', xp: 260 },
  ],
  alltime: [
    { name: 'Ananya R.', initials: 'AR', xp: 940 },
    { name: 'Karthik M.', initials: 'KM', xp: 780 },
    { name: 'Meera S.', initials: 'MS', xp: 620 },
    { name: 'David L.', initials: 'DL', xp: 450 },
  ],
};

export default function Leaderboard({ xp, user }) {
  const [period, setPeriod] = useState('alltime');
  const displayName = user?.username || 'You';
  const initials = (user?.fullName || user?.username || 'YO')
    .slice(0, 2)
    .toUpperCase();

  const entries = [
    ...BOARDS[period],
    { name: `${displayName} (You)`, initials, xp, isYou: true },
  ].sort((a, b) => b.xp - a.xp);

  return (
    <aside className="panel" id="community">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Trophy size={19} style={{ color: 'var(--amber)' }} />
          <h3 style={{ fontSize: '1.15rem' }}>Civic Leaderboard</h3>
        </div>
      </div>

      <div className="filter-tabs" role="tablist" aria-label="Leaderboard timeframe" style={{ marginTop: '0.75rem' }}>
        {[
          { id: 'daily', label: 'Daily' },
          { id: 'weekly', label: 'Weekly' },
          { id: 'alltime', label: 'All Time' },
        ].map((tab) => (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={period === tab.id}
            className={`tab-btn ${period === tab.id ? 'active' : ''}`}
            onClick={() => setPeriod(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="leaderboard-list">
        {entries.map((entry, idx) => {
          const level = Math.floor(entry.xp / 200) + 1;
          return (
            <div key={entry.name} className={`leader-row ${entry.isYou ? 'you' : ''}`}>
              <div className="leader-left">
                <span className="rank-num">#{idx + 1}</span>
                <span
                  className="avatar"
                  style={entry.isYou ? { background: 'var(--emerald)' } : undefined}
                >
                  {entry.initials}
                </span>
                <div>
                  <div className="leader-name">{entry.name}</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    Level {level}
                  </div>
                </div>
              </div>
              <span className="leader-xp">{entry.xp} XP</span>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Award size={18} style={{ color: 'var(--primary)' }} />
          <h4 style={{ fontSize: '1rem' }}>Achievement Badges</h4>
        </div>
        <div className="badges-grid">
          {BADGE_DEFS.map((badge) => {
            const unlocked = xp >= badge.minXp;
            return (
              <div key={badge.id} className={`badge-item ${unlocked ? '' : 'locked'}`} title={badge.desc}>
                <Award size={16} style={{ color: unlocked ? 'var(--amber)' : 'var(--text-muted)' }} />
                <span>{badge.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
