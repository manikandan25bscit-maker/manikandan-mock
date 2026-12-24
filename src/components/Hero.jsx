import React from 'react';
import { ArrowRight, Compass, Play, Sparkles, Target } from 'lucide-react';

export default function Hero({ xp, completedCount, totalTracks, onStartQuickQuiz }) {
  const level = Math.floor(xp / 200) + 1;
  const levelProgress = Math.min(100, Math.round(((xp % 200) / 200) * 100));

  return (
    <section className="hero hero-landing" id="top">
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy animate-fade-up">
          <span className="hero-eyebrow">
            <Sparkles size={14} /> Interactive Civic Learning Platform
          </span>
          <h1>
            Learn civics. <span>Play smart.</span> Be responsible
          </h1>
          <p>
            Playvia transforms civic education into engaging games, bite-sized quizzes, and
            real-world community dilemmas. Build knowledge, earn badges, and become an active,
            informed citizen.
          </p>
          <div className="hero-actions">
            <button className="btn btn-gradient" onClick={onStartQuickQuiz}>
              <Play size={17} /> Get Started
            </button>
            <a href="#tracks" className="btn btn-secondary">
              <Compass size={17} /> Explore Games <ArrowRight size={16} />
            </a>
          </div>
          <div className="hero-metrics">
            <div>
              <div className="metric-val">{totalTracks}</div>
              <div className="metric-label">Civic Tracks</div>
            </div>
            <div>
              <div className="metric-val">16+</div>
              <div className="metric-label">Interactive Quizzes</div>
            </div>
            <div>
              <div className="metric-val">100%</div>
              <div className="metric-label">Free for Citizens</div>
            </div>
          </div>
        </div>

        <div className="hero-visual animate-fade-up delay-1">
          <div className="illustration-wrap" aria-hidden="true">
            <svg
              viewBox="0 0 420 320"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="hero-svg"
            >
              <defs>
                <linearGradient id="bgGlow" x1="0" y1="0" x2="420" y2="320" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#4F46E5" stopOpacity="0.18" />
                  <stop offset="0.5" stopColor="#06B6D4" stopOpacity="0.14" />
                  <stop offset="1" stopColor="#10B981" stopOpacity="0.18" />
                </linearGradient>
                <linearGradient id="domeGrad" x1="120" y1="70" x2="300" y2="220" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#3B5BDB" />
                  <stop offset="1" stopColor="#6366F1" />
                </linearGradient>
                <linearGradient id="badgeGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0CA678" />
                  <stop offset="1" stopColor="#20C997" />
                </linearGradient>
                <linearGradient id="amberGrad" x1="0" y1="0" x2="70" y2="70" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F59F00" />
                  <stop offset="1" stopColor="#FCC419" />
                </linearGradient>
              </defs>

              <rect x="20" y="20" width="380" height="280" rx="28" fill="url(#bgGlow)" />

              {/* Civic Dome / Capitol Illustration */}
              <g className="float-slow">
                <rect x="120" y="218" width="180" height="16" rx="8" fill="#1E293B" opacity="0.12" />
                <rect x="135" y="160" width="150" height="62" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
                <rect x="155" y="174" width="14" height="36" rx="4" fill="#E0E7FF" />
                <rect x="181" y="174" width="14" height="36" rx="4" fill="#E0E7FF" />
                <rect x="207" y="174" width="14" height="36" rx="4" fill="#E0E7FF" />
                <rect x="233" y="174" width="14" height="36" rx="4" fill="#E0E7FF" />
                <rect x="259" y="174" width="14" height="36" rx="4" fill="#E0E7FF" />
                <path d="M148 160 C148 112, 272 112, 272 160 Z" fill="url(#domeGrad)" />
                <rect x="206" y="88" width="8" height="28" rx="4" fill="#3B5BDB" />
                <circle cx="210" cy="84" r="7" fill="#FCC419" />
              </g>

              {/* Floating Check / Quiz Card */}
              <g className="float-fast">
                <rect x="44" y="68" width="118" height="64" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
                <circle cx="72" cy="100" r="16" fill="url(#badgeGrad)" />
                <path d="M65 100 L70 105 L79 95" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="96" y="88" width="52" height="8" rx="4" fill="#CBD5E1" />
                <rect x="96" y="103" width="38" height="7" rx="3.5" fill="#E2E8F0" />
              </g>

              {/* Floating Trophy / XP Pill */}
              <g className="float-reverse">
                <rect x="266" y="54" width="116" height="58" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
                <circle cx="294" cy="83" r="15" fill="url(#amberGrad)" />
                <path d="M294 74 L296.8 79.6 L303 80.5 L298.5 84.9 L299.6 91 L294 88 L288.4 91 L289.5 84.9 L285 80.5 L291.2 79.6 Z" fill="#FFFFFF" />
                <rect x="317" y="72" width="48" height="8" rx="4" fill="#1E293B" opacity="0.7" />
                <rect x="317" y="86" width="34" height="7" rx="3.5" fill="#3B5BDB" opacity="0.65" />
              </g>
            </svg>
          </div>

          <aside className="hero-card" aria-label="Your civic progress">
            <div className="hero-card-header">
              <div>
                <h3 style={{ fontSize: '1.05rem' }}>Your Civic Passport</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {completedCount} of {totalTracks} tracks completed
                </p>
              </div>
              <span className="level-badge">Level {level}</span>
            </div>

            <div className="progress-bar" role="progressbar" aria-valuenow={levelProgress} aria-valuemin="0" aria-valuemax="100">
              <div className="progress-fill" style={{ width: `${levelProgress}%` }} />
            </div>
            <div className="progress-meta" style={{ marginBottom: 0 }}>
              <span>{xp} total XP</span>
              <span>
                <Target size={12} style={{ verticalAlign: 'middle', marginRight: 3 }} />
                {200 - (xp % 200)} XP to Level {level + 1}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
