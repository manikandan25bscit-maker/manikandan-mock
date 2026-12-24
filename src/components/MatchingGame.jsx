import React, { useState } from 'react';
import { CheckCircle2, GripVertical, RotateCcw, Sparkles, XCircle } from 'lucide-react';

const PAIRS = [
  {
    id: 'parliament',
    term: 'Parliament',
    category: 'Parliament',
    meaning: 'The supreme law-making body consisting of the President, Lok Sabha, and Rajya Sabha.',
  },
  {
    id: 'constitution',
    term: 'Constitution',
    category: 'Constitution',
    meaning: 'The supreme written law defining government powers and protecting citizens’ rights.',
  },
  {
    id: 'democracy',
    term: 'Democracy',
    category: 'Democracy',
    meaning: 'A system of government where power is vested in the people through elected representatives.',
  },
  {
    id: 'judiciary',
    term: 'Judiciary',
    category: 'Judiciary',
    meaning: 'The independent court system that interprets laws and delivers impartial justice.',
  },
  {
    id: 'secret-ballot',
    term: 'Secret Ballot',
    category: 'Elections',
    meaning: 'A voting method where each voter’s choice remains confidential and private.',
  },
];

const MEANINGS_ORDER = [
  PAIRS[2],
  PAIRS[4],
  PAIRS[0],
  PAIRS[3],
  PAIRS[1],
];

export default function MatchingGame({ onEarnXp }) {
  const [matched, setMatched] = useState({});
  const [draggedId, setDraggedId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [wrongCount, setWrongCount] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [rewarded, setRewarded] = useState(false);

  const matchedCount = Object.keys(matched).length;
  const allDone = matchedCount === PAIRS.length;

  const tryMatch = (termId, targetId) => {
    if (!termId || matched[targetId]) return;
    if (termId === targetId) {
      const nextMatched = { ...matched, [targetId]: termId };
      setMatched(nextMatched);
      setFeedback({ type: 'good', text: 'Great match! That is correct.' });
      setSelectedId(null);
      if (Object.keys(nextMatched).length === PAIRS.length && !rewarded) {
        setRewarded(true);
        if (onEarnXp) {
          onEarnXp(75, `Completed Civic Terms Matching Game (${PAIRS.length}/${PAIRS.length})`);
        }
      }
    } else {
      setWrongCount((w) => w + 1);
      setFeedback({ type: 'bad', text: 'Not a match — try another meaning!' });
    }
  };

  const handleRestart = () => {
    setMatched({});
    setDraggedId(null);
    setSelectedId(null);
    setWrongCount(0);
    setFeedback(null);
    setRewarded(false);
  };

  return (
    <section className="section" id="matching-game">
      <div className="container">
        <div className="panel">
          <div className="tf-header">
            <div>
              <span className="scenario-tag" style={{ marginBottom: '0.4rem' }}>
                <Sparkles size={13} /> Drag &amp; Drop Matching Game
              </span>
              <h2>Match Civic Terms &amp; Meanings</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
                Drag each term onto its matching definition (or click a term, then click a definition).
              </p>
            </div>
            <div className="tf-scoreboard">
              <span className="tf-pill good">
                <CheckCircle2 size={14} /> {matchedCount}/{PAIRS.length} Matched
              </span>
              <span className="tf-pill bad">
                <XCircle size={14} /> {wrongCount} Misses
              </span>
            </div>
          </div>

          <div className="progress-bar" style={{ margin: '0.9rem 0 1.25rem' }}>
            <div
              className="progress-fill"
              style={{ width: `${Math.round((matchedCount / PAIRS.length) * 100)}%` }}
            />
          </div>

          <div className="match-grid">
            {/* Draggable Terms */}
            <div className="match-col">
              <h4 className="match-col-title">Civic Terms</h4>
              {PAIRS.map((item) => {
                const isMatched = Boolean(matched[item.id]);
                const isSelected = selectedId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    draggable={!isMatched}
                    onDragStart={() => setDraggedId(item.id)}
                    onDragEnd={() => setDraggedId(null)}
                    onClick={() => !isMatched && setSelectedId(isSelected ? null : item.id)}
                    className={`match-term ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''}`}
                    disabled={isMatched}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                      <GripVertical size={15} style={{ opacity: 0.6 }} />
                      <strong>{item.term}</strong>
                    </span>
                    <span className="track-badge">{isMatched ? 'Matched' : item.category}</span>
                  </button>
                );
              })}
            </div>

            {/* Drop Targets (Meanings) */}
            <div className="match-col">
              <h4 className="match-col-title">Meanings</h4>
              {MEANINGS_ORDER.map((item) => {
                const isMatched = Boolean(matched[item.id]);
                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => tryMatch(draggedId, item.id)}
                    onClick={() => tryMatch(selectedId, item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') tryMatch(selectedId, item.id);
                    }}
                    className={`match-slot ${isMatched ? 'matched' : ''}`}
                  >
                    <p>{item.meaning}</p>
                    {isMatched && (
                      <span className="match-slot-tag">
                        <CheckCircle2 size={14} /> {item.term}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {feedback && (
            <div className={`feedback-box ${feedback.type}`} style={{ marginTop: '1rem' }}>
              <strong>{feedback.text}</strong>
              {allDone && (
                <div className="feedback-actions">
                  <span style={{ fontWeight: 700, marginRight: 'auto', alignSelf: 'center' }}>
                    All matched! You earned +75 XP.
                  </span>
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleRestart}>
                    <RotateCcw size={14} /> Play Again
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
