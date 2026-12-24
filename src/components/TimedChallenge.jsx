import React, { useEffect, useMemo, useState } from 'react';
import { Clock, Play, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { CIVIC_TRACKS } from '../data/civicData.js';

const TOTAL_SECONDS = 60;

export default function TimedChallenge({ onEarnXp }) {
  const questionPool = useMemo(() => {
    const all = [];
    CIVIC_TRACKS.forEach((track) => {
      track.questions.forEach((q) => {
        all.push({ ...q, category: track.category });
      });
    });
    return all;
  }, []);

  const [status, setStatus] = useState('idle'); // 'idle' | 'playing' | 'done'
  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);

  useEffect(() => {
    if (status !== 'playing') return;
    if (timeLeft <= 0) {
      setStatus('done');
      if (onEarnXp && score > 0) {
        onEarnXp(score * 15, `Completed 60s Civic Challenge (${score} right)`);
      }
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [status, timeLeft, score, onEarnXp]);

  const startGame = () => {
    setStatus('playing');
    setTimeLeft(TOTAL_SECONDS);
    setIndex(0);
    setScore(0);
    setAnswered(0);
  };

  const handleAnswer = (optIdx) => {
    if (status !== 'playing') return;
    const current = questionPool[index];
    const nextScore = optIdx === current.answer ? score + 1 : score;
    const nextAnswered = answered + 1;
    setScore(nextScore);
    setAnswered(nextAnswered);

    if (index + 1 < questionPool.length) {
      setIndex((i) => i + 1);
    } else {
      setStatus('done');
      if (onEarnXp && nextScore > 0) {
        onEarnXp(nextScore * 15, `Completed 60s Civic Challenge (${nextScore} right)`);
      }
    }
  };

  const current = questionPool[index];
  const progressPct = Math.round(((index) / questionPool.length) * 100);
  const timerUrgent = timeLeft <= 15;

  return (
    <section className="section" id="timed-challenge">
      <div className="container">
        <div className="panel tf-panel">
          <div className="tf-header">
            <div>
              <span className="scenario-tag" style={{ marginBottom: '0.4rem' }}>
                <Sparkles size={13} /> 60-Second Blitz
              </span>
              <h2>Timed Civic Knowledge Challenge</h2>
            </div>

            {status === 'playing' && (
              <div className="tf-scoreboard">
                <span className={`tf-pill ${timerUrgent ? 'bad' : 'timer-pill'}`}>
                  <Clock size={14} /> {timeLeft}s
                </span>
                <span className="tf-pill good">
                  <Trophy size={14} /> Score: {score}
                </span>
              </div>
            )}
          </div>

          {status === 'idle' && (
            <div className="timed-idle">
              <p>
                You have <strong>60 seconds</strong> to answer as many civic questions as you can.
                Track your live score, beat the clock, and earn <strong>+15 XP</strong> for every
                correct answer!
              </p>
              <button type="button" className="btn btn-gradient" onClick={startGame}>
                <Play size={16} /> Start 60s Challenge
              </button>
            </div>
          )}

          {status === 'playing' && current && (
            <div>
              <div className="progress-bar" style={{ margin: '0.85rem 0 0.5rem' }}>
                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
              <div className="progress-meta" style={{ marginBottom: '0.85rem' }}>
                <span>
                  Question {index + 1} of {questionPool.length}
                </span>
                <span className="track-badge">{current.category}</span>
              </div>

              <div className="quiz-question" style={{ marginTop: 0 }}>
                {current.q}
              </div>

              <div className="choice-list">
                {current.options.slice(0, 4).map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    className="choice-btn"
                    onClick={() => handleAnswer(idx)}
                  >
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {status === 'done' && (
            <div className="quiz-summary" style={{ marginTop: '1rem' }}>
              <div className="score-circle">
                {score}/{answered || 0}
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>
                {timeLeft <= 0 ? "Time's Up!" : 'Challenge Complete!'}
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                You answered <strong>{score}</strong> correctly out of{' '}
                <strong>{answered}</strong> attempted and earned{' '}
                <strong>+{score * 15} XP</strong>.
              </p>
              <button type="button" className="btn btn-gradient" onClick={startGame}>
                <RotateCcw size={15} /> Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
