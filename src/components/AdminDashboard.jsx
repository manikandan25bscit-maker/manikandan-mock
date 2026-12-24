import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  Gamepad2,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { CIVIC_TRACKS } from '../data/civicData.js';

const INIT_USERS = [
  { id: 1, name: 'Ananya Rao', username: 'ananya_r', role: 'Learner', xp: 940, status: 'Active' },
  { id: 2, name: 'Karthik M.', username: 'karthik_m', role: 'Learner', xp: 780, status: 'Active' },
  { id: 3, name: 'Meera S.', username: 'meera_s', role: 'Learner', xp: 620, status: 'Active' },
  { id: 4, name: 'David L.', username: 'david_l', role: 'Learner', xp: 450, status: 'Suspended' },
];

const INIT_QUESTIONS = [
  { id: 1, category: 'Rights', text: 'Which article protects the Right to Equality?' },
  { id: 2, category: 'Democracy', text: 'What makes a democratic election free and fair?' },
  { id: 3, category: 'Community', text: 'What is a participatory budget?' },
];

const TABS = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'questions', label: 'Questions', icon: BookOpen },
  { id: 'games', label: 'Games & Categories', icon: Gamepad2 },
  { id: 'scores', label: 'Scores & Activity', icon: Activity },
];

export default function AdminDashboard({ onClose }) {
  const [tab, setTab] = useState('overview');
  const [users, setUsers] = useState(INIT_USERS);
  const [questions, setQuestions] = useState(INIT_QUESTIONS);
  const [newQText, setNewQText] = useState('');
  const [newQCat, setNewQCat] = useState('Rights');
  const [categories, setCategories] = useState([
    'Indian Constitution',
    'Fundamental Rights',
    'Elections',
    'Local Government',
  ]);
  const [newCat, setNewCat] = useState('');
  const [gameStates, setGameStates] = useState(() =>
    CIVIC_TRACKS.reduce((acc, t) => ({ ...acc, [t.id]: true }), {})
  );

  const toggleUserStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u
      )
    );
  };

  const handleAddQuestion = (e) => {
    e.preventDefault();
    if (!newQText.trim()) return;
    setQuestions((prev) => [
      { id: Date.now(), category: newQCat, text: newQText.trim() },
      ...prev,
    ]);
    setNewQText('');
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCat.trim()) return;
    setCategories((prev) => [...prev, newCat.trim()]);
    setNewCat('');
  };

  const activeGamesCount = Object.values(gameStates).filter(Boolean).length;
  const chartData = [
    { label: 'Mon', val: 45 },
    { label: 'Tue', val: 68 },
    { label: 'Wed', val: 58 },
    { label: 'Thu', val: 82 },
    { label: 'Fri', val: 94 },
    { label: 'Sat', val: 76 },
  ];

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="admin-title">
      <div className="modal admin-modal">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span className="brand-mark" style={{ width: 34, height: 34, borderRadius: 10 }}>
              <ShieldCheck size={18} />
            </span>
            <div>
              <h2 id="admin-title" style={{ fontSize: '1.25rem' }}>
                Administrator Dashboard
              </h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Manage users, questions, categories, games, and platform activity
              </p>
            </div>
          </div>
          <button className="close-btn" aria-label="Close admin dashboard" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="filter-tabs" style={{ marginBottom: '1.1rem' }}>
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                className={`tab-btn ${tab === t.id ? 'active' : ''}`}
                onClick={() => setTab(t.id)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
              >
                <Icon size={14} /> {t.label}
              </button>
            );
          })}
        </div>

        {tab === 'overview' && (
          <div>
            <div className="admin-kpis">
              <div className="admin-stat-box">
                <div className="analytics-val">{users.length}</div>
                <div className="analytics-lbl">Registered Users</div>
              </div>
              <div className="admin-stat-box">
                <div className="analytics-val">{questions.length + 13}</div>
                <div className="analytics-lbl">Total Questions</div>
              </div>
              <div className="admin-stat-box">
                <div className="analytics-val">{activeGamesCount}</div>
                <div className="analytics-lbl">Active Games</div>
              </div>
              <div className="admin-stat-box">
                <div className="analytics-val">78%</div>
                <div className="analytics-lbl">Avg. Quiz Accuracy</div>
              </div>
            </div>

            <div className="panel" style={{ marginTop: '1rem', padding: '1rem' }}>
              <h4 style={{ marginBottom: '0.75rem', fontSize: '0.95rem' }}>
                Platform Activity (Last 6 Days)
              </h4>
              <div className="bar-chart" style={{ height: 150 }}>
                {chartData.map((d) => (
                  <div key={d.label} className="bar-col">
                    <div className="bar-track">
                      <div className="bar-fill" style={{ height: `${d.val}%` }}>
                        <span className="bar-val">{d.val}</span>
                      </div>
                    </div>
                    <span className="bar-lbl">{d.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'users' && (
          <div className="admin-list">
            {users.map((u) => (
              <div key={u.id} className="admin-row">
                <div>
                  <strong>{u.name}</strong>{' '}
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                    @{u.username} · {u.xp} XP
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className={`track-badge ${u.status === 'Active' ? 'status-active' : 'status-paused'}`}>
                    {u.status}
                  </span>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => toggleUserStatus(u.id)}
                  >
                    {u.status === 'Active' ? 'Suspend' : 'Activate'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'questions' && (
          <div>
            <form onSubmit={handleAddQuestion} className="admin-inline-form">
              <select
                value={newQCat}
                onChange={(e) => setNewQCat(e.target.value)}
                className="admin-select"
              >
                <option>Rights</option>
                <option>Democracy</option>
                <option>Community</option>
                <option>Media</option>
              </select>
              <input
                type="text"
                placeholder="Add a new civic question..."
                value={newQText}
                onChange={(e) => setNewQText(e.target.value)}
                className="admin-input"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                <Plus size={14} /> Add
              </button>
            </form>

            <div className="admin-list">
              {questions.map((q) => (
                <div key={q.id} className="admin-row">
                  <div>
                    <span className="track-badge" style={{ marginRight: '0.5rem' }}>
                      {q.category}
                    </span>
                    <span style={{ fontSize: '0.88rem' }}>{q.text}</span>
                  </div>
                  <button
                    type="button"
                    className="close-btn"
                    aria-label="Delete question"
                    onClick={() => setQuestions((prev) => prev.filter((item) => item.id !== q.id))}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'games' && (
          <div>
            <form onSubmit={handleAddCategory} className="admin-inline-form">
              <input
                type="text"
                placeholder="Create new civic category..."
                value={newCat}
                onChange={(e) => setNewCat(e.target.value)}
                className="admin-input"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                <Plus size={14} /> Create Category
              </button>
            </form>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1rem' }}>
              {categories.map((c) => (
                <span key={c} className="suggestion-chip">
                  {c}
                </span>
              ))}
            </div>

            <div className="admin-list">
              {CIVIC_TRACKS.map((track) => {
                const active = gameStates[track.id];
                return (
                  <div key={track.id} className="admin-row">
                    <div>
                      <strong>{track.title}</strong>{' '}
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        +{track.xp} XP
                      </span>
                    </div>
                    <button
                      type="button"
                      className={`btn btn-sm ${active ? 'btn-emerald' : 'btn-secondary'}`}
                      onClick={() =>
                        setGameStates((prev) => ({ ...prev, [track.id]: !prev[track.id] }))
                      }
                    >
                      {active ? 'Active' : 'Paused'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'scores' && (
          <div className="admin-list">
            {users
              .slice()
              .sort((a, b) => b.xp - a.xp)
              .map((u, idx) => (
                <div key={u.id} className="admin-row">
                  <div>
                    <span className="rank-num" style={{ marginRight: '0.5rem' }}>
                      #{idx + 1}
                    </span>
                    <strong>{u.name}</strong>
                  </div>
                  <span className="xp-tag">{u.xp} XP</span>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
