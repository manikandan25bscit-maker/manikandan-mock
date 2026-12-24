import React, { useMemo, useState } from 'react';
import { BookOpen, Filter, Gamepad2, HelpCircle, Search, Sparkles, X } from 'lucide-react';
import { CIVIC_TRACKS } from '../data/civicData.js';
import { CIVIC_CATEGORIES } from './CivicCategories.jsx';
import { LEARNING_MATERIALS } from '../data/learningMaterials.js';

const SUGGESTIONS = [
  'Fundamental Rights',
  'Indian Constitution',
  'Secret ballot',
  'Panchayats',
  'Rule of Law',
  'SIFT method',
];

const CATEGORY_FILTERS = ['All', 'Rights', 'Democracy', 'Community', 'Media', 'Materials'];
const DIFFICULTY_FILTERS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function SearchHub({ onStartTrack, onOpenMaterial }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');

  const allItems = useMemo(() => {
    const items = [];

    CIVIC_TRACKS.forEach((track) => {
      items.push({
        id: `track-${track.id}`,
        type: 'Game / Quiz',
        title: track.title,
        subtitle: track.description,
        category: track.category,
        difficulty: track.difficulty,
        actionLabel: 'Play',
        onOpen: () => onStartTrack(track),
      });

      track.questions.forEach((q, idx) => {
        items.push({
          id: `q-${track.id}-${idx}`,
          type: 'Question',
          title: q.q,
          subtitle: `From ${track.title}`,
          category: track.category,
          difficulty: track.difficulty,
          actionLabel: 'Play Quiz',
          onOpen: () => onStartTrack(track),
        });
      });
    });

    CIVIC_CATEGORIES.forEach((cat) => {
      const mat = LEARNING_MATERIALS[cat.id];
      ['beginner', 'intermediate', 'advanced'].forEach((lvl) => {
        if (!mat?.[lvl]) return;
        items.push({
          id: `mat-${cat.id}-${lvl}`,
          type: 'Learning Material',
          title: `${cat.title} (${lvl[0].toUpperCase() + lvl.slice(1)})`,
          subtitle: mat[lvl].explanation,
          category: 'Materials',
          difficulty: lvl[0].toUpperCase() + lvl.slice(1),
          actionLabel: 'Read',
          onOpen: () => onOpenMaterial(cat),
        });
      });
    });

    return items;
  }, [onStartTrack, onOpenMaterial]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (difficulty !== 'All' && item.difficulty !== difficulty) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
      );
    });
  }, [allItems, query, category, difficulty]);

  const showResults = query.trim().length > 0 || category !== 'All' || difficulty !== 'All';

  const getTypeIcon = (type) => {
    if (type === 'Question') return <HelpCircle size={15} style={{ color: 'var(--amber)' }} />;
    if (type === 'Learning Material') return <BookOpen size={15} style={{ color: 'var(--emerald)' }} />;
    return <Gamepad2 size={15} style={{ color: 'var(--primary)' }} />;
  };

  return (
    <section className="section search-section" id="search">
      <div className="container">
        <div className="panel search-panel">
          <div className="search-head">
            <div>
              <h2>Search Playvia</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Find civic topics, quiz questions, games, and learning materials.
              </p>
            </div>
          </div>

          <div className="search-bar-wrap">
            <Search size={18} className="search-icon" />
            <input
              type="search"
              className="search-input"
              placeholder="Search topics, questions, games, or definitions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search civic topics, questions, games, and learning materials"
            />
            {query && (
              <button
                type="button"
                className="search-clear"
                aria-label="Clear search"
                onClick={() => setQuery('')}
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Suggestions */}
          <div className="suggestions-row">
            <span className="suggestions-label">
              <Sparkles size={13} /> Try:
            </span>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                className="suggestion-chip"
                onClick={() => setQuery(s)}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="search-filters">
            <div className="filter-group">
              <span className="filter-label">
                <Filter size={13} /> Category:
              </span>
              <div className="filter-tabs">
                {CATEGORY_FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`tab-btn ${category === cat ? 'active' : ''}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <span className="filter-label">Difficulty:</span>
              <div className="filter-tabs">
                {DIFFICULTY_FILTERS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={`tab-btn ${difficulty === lvl ? 'active' : ''}`}
                    onClick={() => setDifficulty(lvl)}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          {showResults && (
            <div className="search-results">
              <div className="results-meta">
                <span>
                  {results.length} {results.length === 1 ? 'result' : 'results'} found
                </span>
              </div>
              {results.length === 0 ? (
                <div className="empty-results">
                  No matches found. Try another keyword or clear your filters.
                </div>
              ) : (
                <div className="results-list">
                  {results.slice(0, 8).map((item) => (
                    <div key={item.id} className="result-row">
                      <div className="result-info">
                        <div className="result-badges">
                          <span className="result-type">
                            {getTypeIcon(item.type)} {item.type}
                          </span>
                          <span className="track-badge">{item.difficulty}</span>
                        </div>
                        <h4>{item.title}</h4>
                        <p>{item.subtitle}</p>
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={item.onOpen}
                      >
                        {item.actionLabel}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
