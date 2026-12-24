import React, { useState } from 'react';
import { ArrowRight, Check, CheckCircle2, RotateCcw, Sparkles, X, XCircle } from 'lucide-react';

const STATEMENTS = [
  {
    topic: 'Constitution',
    text: 'The Indian Constitution is the supreme law of India and defines the powers of government.',
    answer: true,
    explanation:
      'Every law passed by Parliament or state legislatures must conform to the Constitution of India.',
  },
  {
    topic: 'Rights',
    text: 'Fundamental Rights in India can never be protected by the Supreme Court or High Courts.',
    answer: false,
    explanation:
      'Citizens can directly approach the Supreme Court (Article 32) and High Courts (Article 226) to enforce Fundamental Rights.',
  },
  {
    topic: 'Democracy',
    text: 'In Indian democracy, voting in elections is done by secret ballot so voters can choose freely.',
    answer: true,
    explanation:
      'Secret ballots keep individual votes confidential, protecting citizens from pressure or intimidation.',
  },
  {
    topic: 'Responsibilities',
    text: 'Protecting the natural environment and public property is listed among citizens’ Fundamental Duties.',
    answer: true,
    explanation:
      'Article 51A of the Constitution encourages citizens to safeguard public property, forests, lakes, rivers, and wildlife.',
  },
  {
    topic: 'Democracy',
    text: 'Only one political party is allowed to contest elections in India.',
    answer: false,
    explanation:
      'India has a vibrant multi-party democracy overseen by the independent Election Commission of India.',
  },
  {
    topic: 'Rights',
    text: 'The Right to Equality means citizens are treated equally before the law regardless of caste, gender, or religion.',
    answer: true,
    explanation:
      'Articles 14–18 prohibit discrimination and guarantee equal protection of the laws.',
  },
];

export default function TrueFalseGame({ onEarnXp }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = STATEMENTS[index];
  const isCorrect = picked === current.answer;
  const progress = Math.round(((index + (picked !== null ? 1 : 0)) / STATEMENTS.length) * 100);

  const handleAnswer = (val) => {
    if (picked !== null) return;
    setPicked(val);
    if (val === current.answer) {
      setCorrectCount((c) => c + 1);
    } else {
      setWrongCount((w) => w + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < STATEMENTS.length) {
      setIndex((i) => i + 1);
      setPicked(null);
    } else {
      setFinished(true);
      if (onEarnXp) {
        const earned = correctCount * 15;
        onEarnXp(earned, `Completed True or False Civic Game (${correctCount}/${STATEMENTS.length})`);
      }
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setPicked(null);
    setCorrectCount(0);
    setWrongCount(0);
    setFinished(false);
  };

  return (
    <section className="section" id="true-false">
      <div className="container">
        <div className="panel tf-panel">
          <div className="tf-header">
            <div>
              <span className="scenario-tag" style={{ marginBottom: '0.4rem' }}>
                <Sparkles size={13} /> True or False Game
              </span>
              <h2>Civic Fact Check</h2>
            </div>
            <div className="tf-scoreboard">
              <span className="tf-pill good">
                <CheckCircle2 size={14} /> {correctCount} Correct
              </span>
              <span className="tf-pill bad">
                <XCircle size={14} /> {wrongCount} Incorrect
              </span>
            </div>
          </div>

          <div className="progress-bar" style={{ margin: '0.75rem 0 1rem' }}>
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>

          {!finished ? (
            <div>
              <div className="progress-meta" style={{ marginBottom: '0.6rem' }}>
                <span className="track-badge">{current.topic}</span>
                <span>
                  Statement {index + 1} of {STATEMENTS.length}
                </span>
              </div>

              <p className="tf-statement">&ldquo;{current.text}&rdquo;</p>

              <div className="tf-actions">
                <button
                  type="button"
                  className={`tf-btn true-btn ${
                    picked !== null && current.answer === true
                      ? 'is-correct'
                      : picked === true && current.answer === false
                      ? 'is-wrong'
                      : ''
                  }`}
                  disabled={picked !== null}
                  onClick={() => handleAnswer(true)}
                >
                  <Check size={20} /> True
                </button>
                <button
                  type="button"
                  className={`tf-btn false-btn ${
                    picked !== null && current.answer === false
                      ? 'is-correct'
                      : picked === false && current.answer === true
                      ? 'is-wrong'
                      : ''
                  }`}
                  disabled={picked !== null}
                  onClick={() => handleAnswer(false)}
                >
                  <X size={20} /> False
                </button>
              </div>

              {picked !== null && (
                <div className={`feedback-box ${isCorrect ? 'good' : 'bad'}`}>
                  <strong>
                    {isCorrect ? 'Correct! ' : `Incorrect — this statement is ${current.answer ? 'True' : 'False'}. `}
                  </strong>
                  {current.explanation}
                  <div className="feedback-actions">
                    <button type="button" className="btn btn-primary btn-sm" onClick={handleNext}>
                      {index + 1 < STATEMENTS.length ? 'Next Statement' : 'See Final Score'}{' '}
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="quiz-summary">
              <div className="score-circle">
                {correctCount}/{STATEMENTS.length}
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>
                Round Complete!
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                Accuracy: <strong>{Math.round((correctCount / STATEMENTS.length) * 100)}%</strong> ·{' '}
                Correct: <strong>{correctCount}</strong> · Incorrect:{' '}
                <strong>{wrongCount}</strong> · Earned <strong>+{correctCount * 15} XP</strong>
              </p>
              <button type="button" className="btn btn-gradient" onClick={handleRestart}>
                <RotateCcw size={15} /> Play Again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
