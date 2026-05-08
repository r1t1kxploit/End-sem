/** Safe JSON parse with fallback */
const safeGet = (key, fallback = null) => {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
};

const safeSet = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota exceeded or private mode – fail silently
  }
};

const safeRemove = (key) => {
  try {
    localStorage.removeItem(key);
  } catch {}
};

// ── Theme ──────────────────────────────────────────────
export const getTheme = () => safeGet('iss_theme', 'dark');
export const setTheme = (theme) => safeSet('iss_theme', theme);

// ── Chat history ───────────────────────────────────────
const CHAT_KEY = 'iss_chat';
const MAX_MESSAGES = 30;

export const getChatHistory = () => safeGet(CHAT_KEY, []);
export const saveChatHistory = (messages) =>
  safeSet(CHAT_KEY, messages.slice(-MAX_MESSAGES));
export const clearChatHistory = () => safeRemove(CHAT_KEY);

// ── News cache ─────────────────────────────────────────
const NEWS_KEY = 'iss_news_cache';
const CACHE_TTL = 15 * 60 * 1000; // 15 minutes

export const getNewsCache = () => {
  const cached = safeGet(NEWS_KEY, null);
  if (!cached || !cached.timestamp || !Array.isArray(cached.articles)) return null;
  const age = Date.now() - cached.timestamp;
  if (age > CACHE_TTL) return null; // expired
  return cached;
};

export const getNewsCacheStale = () => safeGet(NEWS_KEY, null); // always return regardless of TTL

export const setNewsCache = (articles) =>
  safeSet(NEWS_KEY, { articles, timestamp: Date.now() });
