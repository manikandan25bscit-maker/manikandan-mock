import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Lightbulb, Play, Sparkles, X } from 'lucide-react';
import { LEARNING_MATERIALS } from '../data/learningMaterials.js';
import { CIVIC_TRACKS } from '../data/civicData.js';

const LEVELS = [
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
];

export default function LearningMaterialModal({ category, onClose, onStartQuiz, onMarkLearned }) {
  const [level, setLevel] = useState('beginner');
  const [learned, setLearned] = useState(false);
  const material = LEARNING_MATERIALS[category.id]?.[level];
  const Icon = category.icon;

  const handleQuiz = () => {
    const track = CIVIC_TRACKS.find((t) => t.id === category.trackId) || CIVIC_TRACKS[0];
    onClose();
    onStartQuiz(track);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="material-title"
    >
      <div className="modal material-modal">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="track-icon" style={{ background: category.bg, color: category.color }}>
              <Icon size={22} />
            </div>
            <div>
              <h2 id="material-title" style={{ fontSize: '1.25rem' }}>
                {category.title}
              </h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Structured Civic Learning Guide
              </p>
            </div>
          </div>
          <button className="close-btn" aria-label="Close learning material" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Level Tabs */}
        <div className="filter-tabs" role="tablist" aria-label="Learning level" style={{ marginBottom: '1rem' }}>
          {LEVELS.map((lvl) => (
            <button
              key={lvl.id}
              role="tab"
              aria-selected={level === lvl.id}
              className={`tab-btn ${level === lvl.id ? 'active' : ''}`}
              onClick={() => setLevel(lvl.id)}
            >
              {lvl.label}
            </button>
          ))}
        </div>

        {material && (
          <div className="material-body">
            <div className="material-block">
              <h4>
                <BookOpen size={16} style={{ color: 'var(--primary)' }} /> Simple Explanation
              </h4>
              <p>{material.explanation}</p>
            </div>

            <div className="material-block">
              <h4>
                <Sparkles size={16} style={{ color: 'var(--amber)' }} /> Important Facts
              </h4>
              <ul>
                {material.facts.map((fact) => (
                  <li key={fact}>
                    <CheckCircle2 size={14} style={{ color: 'var(--emerald)', flexShrink: 0 }} />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="material-block">
              <h4>
                <Lightbulb size={16} style={{ color: 'var(--emerald)' }} /> Real-World Examples
              </h4>
              <ul>
                {material.examples.map((ex) => (
                  <li key={ex}>
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="material-block">
              <h4>Key Definitions</h4>
              <div className="defs-grid">
                {material.definitions.map((d) => (
                  <div key={d.term} className="def-card">
                    <strong>{d.term}</strong>
                    <p>{d.meaning}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-emerald btn-sm"
            disabled={learned}
            onClick={() => {
              setLearned(true);
              if (onMarkLearned) onMarkLearned(category.title);
            }}
          >
            <CheckCircle2 size={14} /> {learned ? 'Learned (+15 XP)' : 'Mark as Learned (+15 XP)'}
          </button>
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-gradient btn-sm" onClick={handleQuiz}>
            <Play size={14} /> Take Topic Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
