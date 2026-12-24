import React from 'react';
import {
  BookOpen,
  Building2,
  CheckSquare,
  HeartHandshake,
  Landmark,
  Play,
  Scale,
  Shield,
  Vote,
} from 'lucide-react';

export const CIVIC_CATEGORIES = [
  {
    id: 'indian-constitution',
    title: 'Indian Constitution',
    description: 'Explore the Preamble, supreme law, and how the Constitution guides India’s democracy.',
    icon: BookOpen,
    color: '#3b5bdb',
    bg: '#eef2ff',
    trackId: 'constitution',
  },
  {
    id: 'fundamental-rights',
    title: 'Fundamental Rights',
    description: 'Learn about equality, freedom of speech, protection against exploitation, and remedies.',
    icon: Scale,
    color: '#0ca678',
    bg: '#e6fcf5',
    trackId: 'constitution',
  },
  {
    id: 'fundamental-duties',
    title: 'Fundamental Duties',
    description: 'Understand citizens’ moral and civic duties—respecting the Constitution and environment.',
    icon: Shield,
    color: '#7048e8',
    bg: '#f3f0ff',
    trackId: 'justice-basics',
  },
  {
    id: 'democracy',
    title: 'Democracy',
    description: 'Discover how rule of the people, accountability, and peaceful debate keep governance fair.',
    icon: Landmark,
    color: '#e67700',
    bg: '#fff4e6',
    trackId: 'elections',
  },
  {
    id: 'elections',
    title: 'Elections',
    description: 'See how secret ballots, the Election Commission, and informed voting shape leadership.',
    icon: Vote,
    color: '#0c8599',
    bg: '#e3fafc',
    trackId: 'elections',
  },
  {
    id: 'government-structure',
    title: 'Government Structure',
    description: 'Understand the Legislature, Executive, and Judiciary and how checks and balances work.',
    icon: Building2,
    color: '#c2255c',
    bg: '#fff0f6',
    trackId: 'justice-basics',
  },
  {
    id: 'local-government',
    title: 'Local Government',
    description: 'Learn how Panchayats and Municipalities manage schools, roads, water, and local budgets.',
    icon: CheckSquare,
    color: '#2b8a3e',
    bg: '#ebfbee',
    trackId: 'local-gov',
  },
  {
    id: 'civic-responsibilities',
    title: 'Civic Responsibilities',
    description: 'Practice everyday citizenship: paying taxes, verifying news, and caring for public spaces.',
    icon: HeartHandshake,
    color: '#d9480f',
    bg: '#fff4e6',
    trackId: 'climate-civics',
  },
];

export default function CivicCategories({ onOpenMaterial }) {
  return (
    <section className="section" id="categories">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>Civic Learning Categories</h2>
            <p>Choose a core topic to read Beginner, Intermediate, and Advanced guides.</p>
          </div>
        </div>

        <div className="categories-grid">
          {CIVIC_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <article key={cat.id} className="category-card">
                <div className="category-illustration" style={{ background: cat.bg }}>
                  <svg viewBox="0 0 120 64" fill="none" className="cat-svg" aria-hidden="true">
                    <circle cx="95" cy="18" r="18" fill={cat.color} opacity="0.12" />
                    <circle cx="24" cy="48" r="14" fill={cat.color} opacity="0.1" />
                  </svg>
                  <div className="cat-icon-badge" style={{ color: cat.color }}>
                    <Icon size={26} />
                  </div>
                </div>
                <h3>{cat.title}</h3>
                <p>{cat.description}</p>
                <button
                  className="btn btn-primary btn-sm"
                  style={{ alignSelf: 'flex-start', marginTop: 'auto' }}
                  onClick={() => onOpenMaterial(cat)}
                >
                  <Play size={13} /> Start Learning
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
