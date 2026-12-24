import React from 'react';
import { Landmark } from 'lucide-react';

export default function Footer({ onOpenAdmin }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="brand" style={{ fontSize: '1.05rem' }}>
          <span className="brand-mark" style={{ width: 28, height: 28, borderRadius: 8 }}>
            <Landmark size={15} />
          </span>
          <span>Playvia</span>
        </div>
        <p>Empowering citizens through interactive civic games and quizzes.</p>
        {onOpenAdmin && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenAdmin}>
            Admin Dashboard
          </button>
        )}
      </div>
    </footer>
  );
}
