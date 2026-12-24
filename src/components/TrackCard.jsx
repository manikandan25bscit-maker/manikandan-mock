import React from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  Landmark,
  Leaf,
  Play,
  Scale,
  ShieldCheck,
  Vote,
} from 'lucide-react';

const ICON_MAP = {
  Scale,
  Vote,
  Building2,
  ShieldCheck,
  Leaf,
  Landmark,
};

export default function TrackCard({ track, completed, onStart }) {
  const Icon = ICON_MAP[track.icon] || Landmark;

  return (
    <article className="track-card">
      <div className="track-top">
        <div className="track-icon" style={{ background: track.bg, color: track.color }}>
          <Icon size={22} />
        </div>
        <span className="track-badge">
          {completed ? (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: 'var(--emerald)' }}>
              <CheckCircle2 size={13} /> Done
            </span>
          ) : (
            track.difficulty
          )}
        </span>
      </div>

      <h3>{track.title}</h3>
      <p>{track.description}</p>

      <div className="track-meta">
        <span>
          <Clock size={14} /> {track.duration}
        </span>
        <span>{track.questions.length} questions</span>
      </div>

      <div className="track-footer">
        <span className="xp-tag">+{track.xp} XP</span>
        <button className="btn btn-primary btn-sm" onClick={() => onStart(track)}>
          <Play size={14} /> {completed ? 'Replay' : 'Play'}
        </button>
      </div>
    </article>
  );
}
