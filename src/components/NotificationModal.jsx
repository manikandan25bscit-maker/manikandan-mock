import React, { useState } from 'react';
import {
  Award,
  Bell,
  BookOpen,
  CheckCheck,
  Gamepad2,
  Target,
  TrendingUp,
  Trophy,
  X,
} from 'lucide-react';

const TYPE_ICON = {
  challenge: { Icon: Target, color: '#0ca678', bg: '#e6fcf5' },
  game: { Icon: Gamepad2, color: '#3b5bdb', bg: '#eef2ff' },
  badge: { Icon: Award, color: '#e67700', bg: '#fff4e6' },
  level: { Icon: TrendingUp, color: '#7048e8', bg: '#f3f0ff' },
  reminder: { Icon: BookOpen, color: '#0c8599', bg: '#e3fafc' },
  leaderboard: { Icon: Trophy, color: '#c2255c', bg: '#fff0f6' },
};

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    type: 'challenge',
    title: 'Daily Civic Challenge Ready',
    message: 'Complete today’s 3 challenges to unlock +50 Bonus XP.',
    time: '5m ago',
    read: false,
  },
  {
    id: 'n2',
    type: 'game',
    title: 'New Game: Civic Terms Matching',
    message: 'Test your knowledge of Parliament, Judiciary, and Elections!',
    time: '1h ago',
    read: false,
  },
  {
    id: 'n3',
    type: 'badge',
    title: 'Badge Unlocked: Civic Beginner',
    message: 'Congratulations! You earned your first Playvia badge.',
    time: 'Today',
    read: false,
  },
  {
    id: 'n4',
    type: 'level',
    title: 'Level Upgrade Available',
    message: 'Earn 60 more XP to advance to the next Civic Level.',
    time: 'Yesterday',
    read: true,
  },
  {
    id: 'n5',
    type: 'reminder',
    title: 'Learning Reminder',
    message: 'Spend 5 minutes on Indian Constitution to keep your streak alive.',
    time: 'Yesterday',
    read: true,
  },
  {
    id: 'n6',
    type: 'leaderboard',
    title: 'Leaderboard Update',
    message: 'You are climbing the Weekly Civic Leaderboard—keep playing!',
    time: '2d ago',
    read: true,
  },
];

export default function NotificationModal({
  notifications,
  onToggleRead,
  onMarkAllRead,
  onClose,
}) {
  const [filter, setFilter] = useState('all');
  const unreadCount = notifications.filter((n) => !n.read).length;
  const visible =
    filter === 'unread' ? notifications.filter((n) => !n.read) : notifications;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notif-title"
    >
      <div className="modal notif-modal">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <Bell size={20} style={{ color: 'var(--primary)' }} />
            <h2 id="notif-title" style={{ fontSize: '1.2rem' }}>
              Notification Centre
            </h2>
            {unreadCount > 0 && (
              <span className="track-badge" style={{ background: 'var(--rose-soft)', color: 'var(--rose)' }}>
                {unreadCount} unread
              </span>
            )}
          </div>
          <button className="close-btn" aria-label="Close notifications" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="notif-toolbar">
          <div className="filter-tabs">
            <button
              type="button"
              className={`tab-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({notifications.length})
            </button>
            <button
              type="button"
              className={`tab-btn ${filter === 'unread' ? 'active' : ''}`}
              onClick={() => setFilter('unread')}
            >
              Unread ({unreadCount})
            </button>
          </div>
          {unreadCount > 0 && (
            <button type="button" className="link-btn" onClick={onMarkAllRead} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <CheckCheck size={15} /> Mark all read
            </button>
          )}
        </div>

        <div className="notif-list">
          {visible.length === 0 ? (
            <div className="empty-results">You&apos;re all caught up!</div>
          ) : (
            visible.map((n) => {
              const meta = TYPE_ICON[n.type] || TYPE_ICON.reminder;
              const Icon = meta.Icon;
              return (
                <button
                  key={n.id}
                  type="button"
                  className={`notif-row ${n.read ? 'read' : 'unread'}`}
                  onClick={() => onToggleRead(n.id)}
                >
                  <div className="notif-icon" style={{ background: meta.bg, color: meta.color }}>
                    <Icon size={17} />
                  </div>
                  <div className="notif-content">
                    <div className="notif-top">
                      <strong>{n.title}</strong>
                      <span className="notif-time">{n.time}</span>
                    </div>
                    <p>{n.message}</p>
                  </div>
                  {!n.read && <span className="unread-dot" aria-label="Unread" />}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
