import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';

const DECISIONS = [
  {
    id: 'cleanliness',
    tag: 'Public Cleanliness',
    title: 'Overflowing Dustbin at the Park',
    prompt:
      'You finish a snack at your local park and see the nearby bin overflowing while people leave wrappers on the grass. What do you do?',
    choices: [
      {
        text: 'Hold onto your wrapper until you find an empty bin and inform the park caretaker.',
        correct: true,
        consequence:
          'Positive Consequence: The park stays cleaner, wildlife stays safe from plastic, and alerting the caretaker gets the bin cleared faster.',
      },
      {
        text: 'Toss your wrapper on top of the overflowing pile.',
        correct: false,
        consequence:
          'Negative Consequence: Wind blows the extra litter across the playground, creating a mess and health hazard for others.',
      },
      {
        text: 'Leave it under the bench since someone else will sweep later.',
        correct: false,
        consequence:
          'Negative Consequence: Hidden litter encourages others to do the same and burdens sanitation workers.',
      },
    ],
  },
  {
    id: 'traffic',
    tag: 'Traffic Rules',
    title: 'Running Late at a Red Light',
    prompt:
      'You are rushing to an important class and reach an empty intersection where the signal just turned red. What is your choice?',
    choices: [
      {
        text: 'Wait patiently until the signal turns green before moving.',
        correct: true,
        consequence:
          'Positive Consequence: You keep pedestrians and cross-traffic safe and set a responsible example on the road.',
      },
      {
        text: 'Speed through quickly because you do not see any cars right now.',
        correct: false,
        consequence:
          'Negative Consequence: A hidden pedestrian or cyclist could be seriously injured, and you risk a heavy fine.',
      },
    ],
  },
  {
    id: 'voting',
    tag: 'Voting',
    title: 'Election Day Decisions',
    prompt:
      'Your local election is tomorrow. A friend sends an unverified viral rumor about a candidate and urges you to vote based on it.',
    choices: [
      {
        text: 'Verify the claim using trusted, non-partisan sources and read candidates’ actual manifestos.',
        correct: true,
        consequence:
          'Positive Consequence: Your vote is informed, fair, and helps elect accountable local leadership.',
      },
      {
        text: 'Vote immediately based on the viral rumor without checking facts.',
        correct: false,
        consequence:
          'Negative Consequence: Misinformation can sway elections away from real community needs.',
      },
    ],
  },
  {
    id: 'public-property',
    tag: 'Public Property',
    title: 'Damage at the Bus Stop',
    prompt:
      'You notice someone scratching graffiti and kicking a metal shelter at a public bus stop. What is the safest civic action?',
    choices: [
      {
        text: 'Stay at a safe distance and report the damage to the local municipal helpline or police.',
        correct: true,
        consequence:
          'Positive Consequence: You protect your own safety while helping authorities preserve shared public infrastructure.',
      },
      {
        text: 'Join in or record it for entertainment.',
        correct: false,
        consequence:
          'Negative Consequence: Public taxes must pay for avoidable repairs instead of better buses, schools, or roads.',
      },
    ],
  },
  {
    id: 'community',
    tag: 'Community Responsibilities',
    title: 'Elderly Neighbor During a Power Cut',
    prompt:
      'A sudden summer power outage hits your street. Your elderly neighbor lives alone and does not have a working torch or phone charger.',
    choices: [
      {
        text: 'Check in on them safely, share a charged flashlight, and offer help contacting family.',
        correct: true,
        consequence:
          'Positive Consequence: Your small act builds a caring, resilient neighborhood where everyone looks out for each other.',
      },
      {
        text: 'Ignore it because it is not your responsibility.',
        correct: false,
        consequence:
          'Negative Consequence: Vulnerable neighbors may be left without essential help during an emergency.',
      },
    ],
  },
];

export default function ScenarioGame({ onEarnXp }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const scenario = DECISIONS[step];

  const handlePick = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    if (scenario.choices[idx].correct) {
      setScore((s) => s + 1);
      if (onEarnXp) {
        onEarnXp(30, `Made a responsible choice on ${scenario.tag}`);
      }
    }
  };

  const handleNext = () => {
    if (step + 1 < DECISIONS.length) {
      setStep((s) => s + 1);
      setPicked(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="panel" id="scenarios">
      <div className="tf-header" style={{ marginBottom: '0.5rem' }}>
        <span className="scenario-tag" style={{ marginBottom: 0 }}>
          <Sparkles size={13} /> Real-Life Civic Decisions
        </span>
        <span className="track-badge">
          {finished ? 'Complete' : `${step + 1} / ${DECISIONS.length}`}
        </span>
      </div>

      {!finished ? (
        <>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.25rem' }}>
            {scenario.tag} · +30 XP
          </div>
          <h3 className="scenario-title">{scenario.title}</h3>
          <p className="scenario-prompt">{scenario.prompt}</p>

          <div className="choice-list">
            {scenario.choices.map((choice, idx) => {
              let cls = '';
              if (picked !== null) {
                if (choice.correct) cls = 'correct';
                else if (idx === picked) cls = 'wrong';
              }
              return (
                <button
                  key={choice.text}
                  type="button"
                  className={`choice-btn ${cls}`}
                  disabled={picked !== null}
                  onClick={() => handlePick(idx)}
                >
                  <span>{choice.text}</span>
                  {picked !== null && choice.correct && <CheckCircle2 size={18} />}
                  {picked !== null && idx === picked && !choice.correct && <XCircle size={18} />}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className={`feedback-box ${scenario.choices[picked].correct ? 'good' : 'bad'}`}>
              <strong>{scenario.choices[picked].consequence}</strong>
              <div className="feedback-actions">
                <button type="button" className="btn btn-emerald btn-sm" onClick={handleNext}>
                  {step + 1 < DECISIONS.length ? 'Next Situation' : 'View Impact Summary'}{' '}
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="quiz-summary">
          <div className="score-circle">
            {score}/{DECISIONS.length}
          </div>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '0.35rem' }}>
            Civic Impact Summary
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.15rem' }}>
            You made <strong>{score}</strong> responsible civic decisions out of{' '}
            <strong>{DECISIONS.length}</strong> real-life situations!
          </p>
          <button type="button" className="btn btn-gradient btn-sm" onClick={handleRestart}>
            <RotateCcw size={14} /> Replay Situations
          </button>
        </div>
      )}
    </div>
  );
}
