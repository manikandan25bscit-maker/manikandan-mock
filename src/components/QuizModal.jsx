import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Send, X, XCircle } from 'lucide-react';

export default function QuizModal({ track, onClose, onComplete }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = track.questions[index];
  const progress = Math.round(((index + (submitted ? 1 : 0)) / track.questions.length) * 100);

  const handleSelect = (optIdx) => {
    if (submitted) return;
    setSelected(optIdx);
  };

  const handleSubmitAnswer = () => {
    if (selected === null || submitted) return;
    setSubmitted(true);
    if (selected === current.answer) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < track.questions.length) {
      setIndex((i) => i + 1);
      setSelected(null);
      setSubmitted(false);
    } else {
      const earnedXp = Math.round((score / track.questions.length) * track.xp);
      setFinished(true);
      onComplete(track.id, earnedXp);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setSubmitted(false);
    setScore(0);
    setFinished(false);
  };

  const percentage = Math.round((score / track.questions.length) * 100);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="quiz-title">
      <div className="modal">
        <div className="modal-header">
          <div>
            <span className="track-badge" style={{ marginBottom: '0.35rem', display: 'inline-block' }}>
              {track.category}
            </span>
            <h2 id="quiz-title" style={{ fontSize: '1.25rem' }}>
              {track.title}
            </h2>
          </div>
          <button className="close-btn" aria-label="Close quiz" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {!finished ? (
          <>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="progress-meta" style={{ marginBottom: '0.5rem' }}>
              <span>
                Question {index + 1} of {track.questions.length}
              </span>
              <span>Score: {score}</span>
            </div>

            <div className="quiz-question">{current.q}</div>

            <div className="choice-list">
              {current.options.slice(0, 4).map((option, optIdx) => {
                let stateClass = '';
                if (!submitted && selected === optIdx) {
                  stateClass = 'selected';
                } else if (submitted) {
                  if (optIdx === current.answer) stateClass = 'correct';
                  else if (optIdx === selected) stateClass = 'wrong';
                }
                return (
                  <button
                    key={option}
                    type="button"
                    className={`choice-btn ${stateClass}`}
                    disabled={submitted}
                    onClick={() => handleSelect(optIdx)}
                  >
                    <span>{option}</span>
                    {submitted && optIdx === current.answer && <CheckCircle2 size={18} />}
                    {submitted && optIdx === selected && optIdx !== current.answer && <XCircle size={18} />}
                  </button>
                );
              })}
            </div>

            {!submitted ? (
              <div className="feedback-actions" style={{ marginTop: '1.1rem' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={selected === null}
                  onClick={handleSubmitAnswer}
                  style={{ opacity: selected === null ? 0.5 : 1 }}
                >
                  <Send size={15} /> Submit Answer
                </button>
              </div>
            ) : (
              <div className={`feedback-box ${selected === current.answer ? 'good' : 'bad'}`}>
                <strong>
                  {selected === current.answer
                    ? 'Correct! '
                    : `Incorrect — Correct answer: "${current.options[current.answer]}". `}
                </strong>
                {current.explanation}
                <div className="feedback-actions">
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleNext}>
                    {index + 1 < track.questions.length ? 'Next Question' : 'See Final Score'}{' '}
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="quiz-summary">
            <div className="score-circle">
              {score}/{track.questions.length}
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.35rem' }}>
              {score === track.questions.length ? 'Civic Master!' : 'Quiz Complete!'}
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.4rem' }}>
              Final Score: <strong>{percentage}%</strong> · You earned{' '}
              <strong>+{Math.round((score / track.questions.length) * track.xp)} XP</strong>
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-secondary" onClick={handleRestart}>
                <RotateCcw size={15} /> Play Again
              </button>
              <button type="button" className="btn btn-primary" onClick={onClose}>
                Back to Tracks
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
