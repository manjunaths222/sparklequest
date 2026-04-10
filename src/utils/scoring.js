// ── Scoring constants ─────────────────────────────────────────
export const STAR_POINTS = 2;
export const HEART_POINTS = 1;
export const ANGRY_POINTS = -1;

export const MAX_STARS = 5;
export const MAX_HEARTS = 3;
export const MAX_ANGRY = 3;

// Max possible per day: (5×2) + (3×1) = 13
export const MAX_DAILY_POSITIVE = MAX_STARS * STAR_POINTS + MAX_HEARTS * HEART_POINTS;
// Max points per 31-day month
export const MAX_MONTHLY = MAX_DAILY_POSITIVE * 31;

// ── Per-entry score ───────────────────────────────────────────
export function calcDayScore({ stars = 0, hearts = 0, angry = 0 }) {
  return (stars * STAR_POINTS) + (hearts * HEART_POINTS) + (angry * ANGRY_POINTS);
}

export function calcMonthScore(entries) {
  // entries: { 'YYYY-MM-DD': { stars, hearts, angry }, ... }
  return Object.values(entries).reduce(
    (sum, e) => sum + calcDayScore(e),
    0
  );
}

// ── Mood label & character key based on day score ────────────
export function getMoodKey({ stars = 0, hearts = 0, angry = 0 }) {
  const score = calcDayScore({ stars, hearts, angry });
  if (angry >= 3) return 'terrible';
  if (score <= 0) return 'terrible';
  if (score <= 2) return 'bad';
  if (score <= 5) return 'okay';
  if (score <= 8) return 'good';
  if (score <= 10) return 'great';
  return 'superstar'; // perfect or near-perfect day
}

export function getMoodLabel(moodKey) {
  const labels = {
    superstar: '🌟 SUPERSTAR DAY!',
    great: '😄 GREAT JOB!',
    good: '😊 GOOD DAY!',
    okay: '🙂 OKAY DAY',
    bad: '😠 NOT SO GOOD',
    terrible: '😡 VERY BAD DAY',
  };
  return labels[moodKey] || labels.okay;
}

// ── Monthly performance tier ──────────────────────────────────
// Returns 0-5 tier index to pick from reward targets list
export function getMonthTier(monthScore, daysInMonth) {
  const maxPossible = MAX_DAILY_POSITIVE * daysInMonth;
  const pct = maxPossible > 0 ? (monthScore / maxPossible) * 100 : 0;
  if (pct >= 90) return 5;   // top tier
  if (pct >= 75) return 4;
  if (pct >= 60) return 3;
  if (pct >= 45) return 2;
  if (pct >= 30) return 1;
  return 0;                  // lowest tier
}

export function getMonthPercent(monthScore, daysInMonth) {
  const maxPossible = MAX_DAILY_POSITIVE * daysInMonth;
  return maxPossible > 0 ? Math.max(0, Math.round((monthScore / maxPossible) * 100)) : 0;
}

// ── Days in a given month ─────────────────────────────────────
export function daysInMonth(year, month) {
  // month: 1-indexed
  return new Date(year, month, 0).getDate();
}

// ── Date helpers ──────────────────────────────────────────────
export function toDateStr(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function toYearMonth(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

export function isLastDayOfMonth(date) {
  const next = new Date(date);
  next.setDate(date.getDate() + 1);
  return next.getDate() === 1;
}
