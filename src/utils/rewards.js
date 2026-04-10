// ── Default scratch card gift pool ────────────────────────────
export const DEFAULT_GIFTS = [
  { id: 'story_book', label: '📚 Story Book', emoji: '📚', color: '#ff6f00' },
  { id: 'drawing_book', label: '🎨 Drawing Book', emoji: '🎨', color: '#ad1457' },
  { id: 'art_supplies', label: '✏️ Drawing/Painting Set', emoji: '✏️', color: '#1565c0' },
  { id: 'sketch_pens', label: '🖊️ Sketch & Magic Pens', emoji: '🖊️', color: '#6a1b9a' },
  { id: 'soft_toy', label: '🧸 Soft Toy', emoji: '🧸', color: '#e65100' },
  { id: 'play_toy', label: '🎮 Play Toy', emoji: '🎮', color: '#2e7d32' },
  { id: 'puzzle', label: '🧩 Fun Puzzle', emoji: '🧩', color: '#00695c' },
  { id: 'stickers', label: '⭐ Sticker Collection', emoji: '⭐', color: '#f57f17' },
];

// ── Default activity targets (lowest to highest tier) ─────────
export const DEFAULT_TARGETS = [
  { id: 'park', label: '🌳 Park Visit', emoji: '🌳', tier: 0, color: '#2e7d32' },
  { id: 'trekking', label: '🥾 Trekking Trip', emoji: '🥾', tier: 1, color: '#4e342e' },
  { id: 'restaurant', label: '🍽️ Restaurant Dinner', emoji: '🍽️', tier: 2, color: '#e65100' },
  { id: 'movie', label: '🎬 Movie Theatre', emoji: '🎬', tier: 3, color: '#1a237e' },
  { id: 'play_area', label: '🎡 Play Area / Fun Zone', emoji: '🎡', tier: 4, color: '#880e4f' },
  { id: 'mall', label: '🛍️ Mall Visit', emoji: '🛍️', tier: 5, color: '#006064' },
  { id: 'long_drive', label: '🚗 Long Drive + Food', emoji: '🚗', tier: 6, color: '#311b92' },
  { id: 'theme_park', label: '🎢 Theme Park Day!', emoji: '🎢', tier: 7, color: '#b71c1c' },
];

export const DEFAULT_CONFIG = {
  gifts: DEFAULT_GIFTS,
  targets: DEFAULT_TARGETS,
  scoring: {
    starPoints: 2,
    heartPoints: 1,
    angryPoints: -1,
  },
  limits: {
    maxStars: 5,
    maxHearts: 3,
    maxAngry: 3,
  },
  createdAt: new Date().toISOString(),
};

// ── Pick a random gift from the pool ─────────────────────────
export function pickRandomGift(gifts) {
  return gifts[Math.floor(Math.random() * gifts.length)];
}

// ── Determine activity target from tier ──────────────────────
export function getTargetForTier(targets, tier) {
  // Find the target matching exactly, or the highest below
  const sorted = [...targets].sort((a, b) => a.tier - b.tier);
  let best = sorted[0];
  for (const t of sorted) {
    if (t.tier <= tier) best = t;
  }
  return best;
}
