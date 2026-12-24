import React from 'react';
import { Award, Gamepad2, Globe2, ShieldCheck, Smartphone, Zap } from 'lucide-react';

const FEATURES = [
  {
    icon: Gamepad2,
    title: 'Interactive Civic Games',
    description: 'Practice real-world decisions through branching dilemmas and neighborhood simulations.',
    gradient: 'linear-gradient(135deg, #3b5bdb, #5c7cfa)',
  },
  {
    icon: Zap,
    title: 'Bite-Sized Quizzes',
    description: 'Master rights, elections, and local governance in quick 3-minute sessions with instant feedback.',
    gradient: 'linear-gradient(135deg, #0ca678, #20c997)',
  },
  {
    icon: Award,
    title: 'XP, Streaks & Badges',
    description: 'Stay motivated by leveling up your Civic Passport and unlocking achievement badges.',
    gradient: 'linear-gradient(135deg, #f59f00, #fcc419)',
  },
  {
    icon: ShieldCheck,
    title: 'Media Literacy Ready',
    description: 'Learn how to spot misinformation, verify sources, and engage respectfully online.',
    gradient: 'linear-gradient(135deg, #7048e8, #9775fa)',
  },
  {
    icon: Globe2,
    title: 'Community Leaderboard',
    description: 'Compare progress with fellow learners and celebrate responsible civic participation.',
    gradient: 'linear-gradient(135deg, #0c8599, #22b8cf)',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    description: 'Play seamlessly on phones, tablets, and desktops—your progress saves automatically.',
    gradient: 'linear-gradient(135deg, #e64980, #f06595)',
  },
];

export default function Features() {
  return (
    <section className="section features-section" id="features">
      <div className="container">
        <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center' }}>
          <div style={{ maxWidth: 640 }}>
            <span className="hero-eyebrow" style={{ marginBottom: '0.75rem' }}>
              Why Playvia?
            </span>
            <h2>Designed to make civics fun, memorable, and actionable</h2>
            <p>
              Everything you need to build real civic confidence—wrapped in a crisp, modern game experience.
            </p>
          </div>
        </div>

        <div className="features-grid">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="feature-card">
                <div className="feature-icon" style={{ background: feature.gradient }}>
                  <Icon size={22} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
