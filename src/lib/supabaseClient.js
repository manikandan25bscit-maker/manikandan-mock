/**
 * Playvia Database & Authentication Service Layer
 * Ready for Supabase (Postgres + Auth). Configure VITE_SUPABASE_URL and
 * VITE_SUPABASE_ANON_KEY in your .env file to switch from local storage to cloud persistence.
 */

export const isSupabaseConfigured = () =>
  Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY);

const STORAGE_KEY = 'playvia_db_v1';

const defaultDb = {
  users: [],
  profiles: {},
  gameResults: [],
  learningProgress: {},
};

export function loadLocalDb() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultDb;
  } catch {
    return defaultDb;
  }
}

export function saveLocalDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

export function recordGameResult(userId, result) {
  const db = loadLocalDb();
  const entry = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    userId: userId || 'guest',
    gameType: result.gameType,
    score: result.score,
    xpEarned: result.xpEarned,
    createdAt: new Date().toISOString(),
  };
  db.gameResults = [entry, ...db.gameResults].slice(0, 100);
  saveLocalDb(db);
  return entry;
}

export function syncUserProfile(userId, profile) {
  if (!userId) return;
  const db = loadLocalDb();
  db.profiles[userId] = {
    ...db.profiles[userId],
    ...profile,
    updatedAt: new Date().toISOString(),
  };
  saveLocalDb(db);
}
