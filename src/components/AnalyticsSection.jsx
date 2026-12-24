import React from 'react';
import { BarChart3, CheckCircle2, Target, TrendingUp, XCircle } from 'lucide-react';
import { CIVIC_TRACKS } from '../data/civicData.js';

export default function AnalyticsSection({ xp, completedIds }) {
  const gamesPlayed = Math.max(completedIds.length, Math.floor(xp / 110));
  const questionsAnswered = Math.max(gamesPlayed * 3, 6);
  const correctAnswers = Math.min(questionsAnswered, Math.round(questionsAnswered * 0.78));
  const incorrectAnswers = questionsAnswered - correctAnswers;
  const accuracy = Math.round((correctAnswers / questionsAnswered) * 100);

  const weeklyTrend = [
    { day: 'Mon', val: 35 },
    { day: 'Tue', val: 52 },
    { day: 'Wed', val: 48 },
    { day: 'Thu', val: 70 },
    { day: 'Fri', val: 82 },
    { day: 'Sat', val: Math.min(100, Math.max(60, Math.round((xp % 200) / 2))) },
  ];

  return (
    <section className="section" id="analytics">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="hero-eyebrow" style={{ marginBottom: '0.5rem' }}>
              <TrendingUp size={13} /> Personal Learning Analytics
            </span>
            <h2>Your Civic Growth &amp; Performance</h2>
            <p>Track accuracy, completed topics, and improvement over time.</p>
          </div>
        </div>

        {/* Summary KPI Cards */}
        <div className="analytics-kpis">
          <div className="panel analytics-stat">
            <BarChart3 size={20} style={{ color: 'var(--primary)' }} />
            <div className="analytics-val">{gamesPlayed}</div>
            <div className="analytics-lbl">Games Played</div>
          </div>
          <div className="panel analytics-stat">
            <Target size={20} style={{ color: 'var(--amber)' }} />
            <div className="analytics-val">{questionsAnswered}</div>
            <div className="analytics-lbl">Questions Answered</div>
          </div>
          <div className="panel analytics-stat">
            <CheckCircle2 size={20} style={{ color: 'var(--emerald)' }} />
            <div className="analytics-val">{correctAnswers}</div>
            <div className="analytics-lbl">Correct Answers</div>
          </div>
          <div className="panel analytics-stat">
            <XCircle size={20} style={{ color: 'var(--rose)' }} />
            <div className="analytics-val">{incorrectAnswers}</div>
            <div className="analytics-lbl">Incorrect Answers</div>
          </div>
          <div className="panel analytics-stat">
            <TrendingUp size={20} style={{ color: 'var(--primary)' }} />
            <div className="analytics-val">{accuracy}%</div>
            <div className="analytics-lbl">Accuracy Rate</div>
          </div>
          <div className="panel analytics-stat">
            <CheckCircle2 size={20} style={{ color: 'var(--emerald)' }} />
            <div className="analytics-val">
              {completedIds.length}/{CIVIC_TRACKS.length}
            </div>
            <div className="analytics-lbl">Completed Topics</div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="analytics-charts-grid">
          {/* Bar Chart: Improvement Over Time */}
          <div className="panel">
            <h3 style={{ fontSize: '1.08rem', marginBottom: '0.35rem' }}>
              Learning Improvement Over Time
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Weekly civic mastery trend (%)
            </p>
            <div className="bar-chart" role="img" aria-label="Weekly learning improvement bar chart">
              {weeklyTrend.map((pt) => (
                <div key={pt.day} className="bar-col">
                  <div className="bar-track">
                    <div className="bar-fill" style={{ height: `${pt.val}%` }}>
                      <span className="bar-val">{pt.val}%</span>
                    </div>
                  </div>
                  <span className="bar-lbl">{pt.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Topic Mastery Progress Bars */}
          <div className="panel">
            <h3 style={{ fontSize: '1.08rem', marginBottom: '0.35rem' }}>
              Topic Mastery Progress
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Completion across Playvia civic tracks
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {CIVIC_TRACKS.map((track) => {
                const done = completedIds.includes(track.id);
                const pct = done ? 100 : 35;
                return (
                  <div key={track.id}>
                    <div className="progress-meta" style={{ marginBottom: '0.25rem' }}>
                      <span style={{ fontWeight: 600, color: 'var(--text)' }}>{track.title}</span>
                      <span>{done ? '100%' : 'In Progress'}</span>
                    </div>
                    <div className="progress-bar" style={{ margin: 0 }}>
                      <div
                        className="progress-fill"
                        style={{
                          width: `${pct}%`,
                          background: done ? 'var(--emerald)' : track.color,
                        }}
                      />
                    </div>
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
