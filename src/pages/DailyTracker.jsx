import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { useData } from '../contexts/DataContext';
import { getTheme } from '../utils/themes';
import {
  toDateStr, calcDayScore, getMoodKey, getMoodLabel,
  MAX_STARS, MAX_HEARTS, MAX_ANGRY,
} from '../utils/scoring';

const today = new Date();
const todayStr = toDateStr(today);

// ── Floating particle burst ───────────────────────────────────
function ParticleBurst({ emojis, trigger }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!trigger) return;
    const newParticles = Array.from({ length: 10 }, (_, i) => ({
      id: Date.now() + i,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      x: 40 + Math.random() * 20,
      y: 40 + Math.random() * 20,
      dx: (Math.random() - 0.5) * 200,
      dy: -80 - Math.random() * 120,
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 1500);
  }, [trigger]);

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999, overflow: 'hidden' }}>
      {particles.map(p => (
        <motion.div
          key={p.id}
          initial={{ x: `${p.x}vw`, y: `${p.y}vh`, scale: 1, opacity: 1 }}
          animate={{ x: `calc(${p.x}vw + ${p.dx}px)`, y: `calc(${p.y}vh + ${p.dy}px)`, scale: 0, opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          style={{ position: 'fixed', fontSize: '1.8rem' }}
        >
          {p.emoji}
        </motion.div>
      ))}
    </div>
  );
}

// ── Celebration overlay ───────────────────────────────────────
function CelebrationOverlay({ moodKey, theme, onClose }) {
  const char = theme.characters[moodKey] || theme.characters.good;

  useEffect(() => {
    if (['superstar', 'great', 'good'].includes(moodKey)) {
      confetti({
        particleCount: moodKey === 'superstar' ? 200 : 100,
        spread: 80,
        origin: { x: 0.5, y: 0.5 },
        colors: ['#ffd700', '#ff6b9d', '#7c3aed', '#00d4ff'],
        shapes: ['star', 'circle'],
      });
    }
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, []);

  const moodConfigs = {
    superstar: {
      bg: 'linear-gradient(135deg, #ffd700, #ff6b00)',
      title: '🌟 SUPERSTAR! 🌟',
      subtitle: 'Absolutely AMAZING day! You are a true superstar!',
      stars: '⭐⭐⭐⭐⭐',
    },
    great: {
      bg: 'linear-gradient(135deg, #00d4ff, #7c3aed)',
      title: '🎉 GREAT JOB! 🎉',
      subtitle: 'What an awesome day! Keep it up champ!',
      stars: '⭐⭐⭐⭐',
    },
    good: {
      bg: 'linear-gradient(135deg, #2e7d32, #66bb6a)',
      title: '😊 GOOD DAY! 😊',
      subtitle: 'Nice work today! Tomorrow can be even better!',
      stars: '⭐⭐⭐',
    },
    okay: {
      bg: 'linear-gradient(135deg, #1565c0, #42a5f5)',
      title: '🙂 Okay Day',
      subtitle: 'An alright day. Try for a bit more tomorrow!',
      stars: '⭐⭐',
    },
    bad: {
      bg: 'linear-gradient(135deg, #e65100, #ff8f00)',
      title: '😠 Hmm...',
      subtitle: 'Not so great today. Let\'s do better tomorrow, okay?',
      stars: '⭐',
    },
    terrible: {
      bg: 'linear-gradient(135deg, #b71c1c, #c62828)',
      title: '😡 Oh Dear...',
      subtitle: 'Very bad day! We need to talk and do much better!',
      stars: '💔',
    },
  };

  const cfg = moodConfigs[moodKey] || moodConfigs.okay;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        exit={{ scale: 0 }}
        transition={{ type: 'spring', bounce: 0.5 }}
        style={{
          background: cfg.bg,
          borderRadius: '32px',
          padding: '48px 40px',
          textAlign: 'center',
          maxWidth: 400,
          width: '100%',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        }}
        onClick={e => e.stopPropagation()}
      >
        <motion.div
          animate={{
            y: [0, -20, 0, -15, 0],
            rotate: [0, 10, -10, 8, 0],
            scale: [1, 1.2, 1, 1.15, 1],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ fontSize: '5rem', marginBottom: '16px' }}
        >
          {char.emoji}
        </motion.div>

        <motion.h2
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          style={{
            fontFamily: "'Fredoka One', cursive",
            fontSize: '2rem',
            color: '#fff',
            marginBottom: '12px',
            textShadow: '0 2px 12px rgba(0,0,0,0.3)',
          }}
        >
          {cfg.title}
        </motion.h2>

        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.05rem', marginBottom: '20px', lineHeight: 1.4 }}>
          {cfg.subtitle}
        </p>

        <div style={{ fontSize: '1.8rem', letterSpacing: '6px', marginBottom: '20px' }}>
          {cfg.stars}
        </div>

        <motion.div
          style={{
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '16px',
            padding: '12px 20px',
            marginBottom: '20px',
          }}
        >
          <p style={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem' }}>{char.label}</p>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          style={{
            background: 'rgba(255,255,255,0.25)',
            border: '2px solid rgba(255,255,255,0.5)',
            color: '#fff',
            padding: '12px 32px',
            borderRadius: '100px',
            fontWeight: 800,
            fontSize: '1rem',
          }}
        >
          Awesome! 🎊
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

// ── Score counter display ─────────────────────────────────────
function ScoreCounter({ stars, hearts, angry }) {
  const score = calcDayScore({ stars, hearts, angry });
  return (
    <div style={{
      display: 'flex',
      gap: '16px',
      justifyContent: 'center',
      alignItems: 'center',
      flexWrap: 'wrap',
    }}>
      <ScorePill icon="⭐" count={stars} max={MAX_STARS} color="#ffd700" />
      <ScorePill icon="💖" count={hearts} max={MAX_HEARTS} color="#ff6b9d" />
      <ScorePill icon="😤" count={angry} max={MAX_ANGRY} color="#ff4444" negative />
      <div style={{
        background: score >= 0 ? 'rgba(0,212,100,0.2)' : 'rgba(255,68,68,0.2)',
        border: `1px solid ${score >= 0 ? 'rgba(0,212,100,0.4)' : 'rgba(255,68,68,0.4)'}`,
        borderRadius: '100px',
        padding: '8px 20px',
        color: score >= 0 ? '#4eff9a' : '#ff6b6b',
        fontWeight: 800,
        fontSize: '1.1rem',
      }}>
        {score >= 0 ? '+' : ''}{score} pts
      </div>
    </div>
  );
}

function ScorePill({ icon, count, max, color, negative }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      background: `${color}22`,
      border: `1px solid ${color}44`,
      borderRadius: '100px',
      padding: '6px 14px',
    }}>
      <span>{icon}</span>
      <span style={{ color, fontWeight: 800 }}>{count}</span>
      <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>/{max}</span>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────
export default function DailyTracker({ dateOverride }) {
  const { childId, dateStr: paramDate } = useParams();
  const navigate = useNavigate();
  const { children, getEntry, saveEntry, config } = useData();

  const child = children.find(c => c.id === childId);
  const theme = getTheme(child?.theme || 'jungle');
  const dateStr = paramDate || todayStr;
  const isToday = dateStr === todayStr;

  const limits = config?.limits || { maxStars: MAX_STARS, maxHearts: MAX_HEARTS, maxAngry: MAX_ANGRY };

  const [stars, setStars] = useState(0);
  const [hearts, setHearts] = useState(0);
  const [angry, setAngry] = useState(0);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationMood, setCelebrationMood] = useState('good');
  const [starBurst, setStarBurst] = useState(0);
  const [heartBurst, setHeartBurst] = useState(0);
  const [angryBurst, setAngryBurst] = useState(0);

  // Load existing entry
  useEffect(() => {
    if (!childId) return;
    setLoading(true);
    getEntry(childId, dateStr).then(entry => {
      if (entry) {
        setStars(entry.stars || 0);
        setHearts(entry.hearts || 0);
        setAngry(entry.angry || 0);
        setNote(entry.note || '');
        setSaved(true);
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [childId, dateStr]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveEntry(childId, dateStr, { stars, hearts, angry, note });
      setSaved(true);
      const mood = getMoodKey({ stars, hearts, angry });
      setCelebrationMood(mood);
      setShowCelebration(true);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handleStarClick = (n) => {
    const newVal = stars === n ? n - 1 : n;
    setStars(newVal);
    setSaved(false);
    if (newVal > stars) setStarBurst(b => b + 1);
  };

  const handleHeartClick = (n) => {
    const newVal = hearts === n ? n - 1 : n;
    setHearts(newVal);
    setSaved(false);
    if (newVal > hearts) setHeartBurst(b => b + 1);
  };

  const handleAngryClick = (n) => {
    const newVal = angry === n ? n - 1 : n;
    setAngry(newVal);
    setSaved(false);
    if (newVal > angry) setAngryBurst(b => b + 1);
  };

  const displayDate = new Date(dateStr + 'T12:00:00');
  const dateLabel = isToday
    ? "Today's Tracker 🌟"
    : displayDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  if (!child) {
    return (
      <div style={{ minHeight: '100vh', background: '#0f0c29', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: '#fff', textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>😕</div>
          <p>Child not found</p>
          <button onClick={() => navigate('/dashboard')} style={{ background: '#7c3aed', color: '#fff', padding: '10px 20px', borderRadius: '10px', marginTop: '16px' }}>
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: theme.bgGradient,
      padding: '0 0 40px',
    }}>
      {/* Particle bursts */}
      <ParticleBurst emojis={['⭐', '🌟', '✨', '💫']} trigger={starBurst} />
      <ParticleBurst emojis={['💖', '💗', '💕', '❤️']} trigger={heartBurst} />
      <ParticleBurst emojis={['😤', '💢', '⚡', '🔴']} trigger={angryBurst} />

      {/* Celebration overlay */}
      <AnimatePresence>
        {showCelebration && (
          <CelebrationOverlay
            moodKey={celebrationMood}
            theme={theme}
            onClose={() => setShowCelebration(false)}
          />
        )}
      </AnimatePresence>

      {/* Header */}
      <div style={{
        background: 'rgba(0,0,0,0.25)',
        backdropFilter: 'blur(10px)',
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/dashboard')}
          style={{
            background: 'rgba(255,255,255,0.15)',
            border: 'none',
            borderRadius: '50%',
            width: 40,
            height: 40,
            color: '#fff',
            fontSize: '1.2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >←</motion.button>

        <div style={{ flex: 1 }}>
          <h1 style={{
            fontFamily: "'Fredoka One', cursive",
            color: '#fff',
            fontSize: '1.3rem',
            textShadow: '0 2px 8px rgba(0,0,0,0.3)',
          }}>
            {child.name}'s {dateLabel}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>
            {theme.name}
          </p>
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate(`/child/${childId}/calendar`)}
          style={{
            background: 'rgba(255,255,255,0.15)',
            border: 'none',
            borderRadius: '50%',
            width: 40,
            height: 40,
            color: '#fff',
            fontSize: '1.2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >📅</motion.button>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
          <div className="spinner" />
        </div>
      ) : (
        <div style={{ maxWidth: 480, margin: '0 auto', padding: '24px 20px' }}>

          {/* Character */}
          <motion.div
            className="glass-card"
            style={{
              padding: '32px 24px',
              textAlign: 'center',
              marginBottom: '20px',
              background: 'rgba(0,0,0,0.25)',
            }}
          >
            <motion.div
              key={getMoodKey({ stars, hearts, angry })}
              initial={{ scale: 0.5, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', bounce: 0.5 }}
              style={{ fontSize: '5rem', marginBottom: '12px' }}
            >
              {theme.characters[getMoodKey({ stars, hearts, angry })]?.emoji || '😊'}
            </motion.div>
            <p style={{
              fontFamily: "'Fredoka One', cursive",
              color: '#fff',
              fontSize: '1.3rem',
              textShadow: '0 2px 8px rgba(0,0,0,0.3)',
            }}>
              {getMoodLabel(getMoodKey({ stars, hearts, angry }))}
            </p>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', marginTop: '4px' }}>
              {theme.characters[getMoodKey({ stars, hearts, angry })]?.label}
            </p>
          </motion.div>

          {/* Score summary */}
          <div style={{ marginBottom: '20px' }}>
            <ScoreCounter stars={stars} hearts={hearts} angry={angry} />
          </div>

          {/* ── STARS ── */}
          <TrackerSection
            title="⭐ Stars"
            subtitle={`Good behaviour (max ${limits.maxStars})`}
            color="#ffd700"
          >
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
              {Array.from({ length: limits.maxStars }, (_, i) => (
                <motion.button
                  key={i}
                  className={`star-btn ${i < stars ? 'active' : ''}`}
                  whileHover={{ scale: 1.3, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleStarClick(i + 1)}
                  style={{ fontSize: '2.5rem', background: 'none', border: 'none' }}
                >
                  <motion.span
                    animate={i < stars ? {
                      filter: ['brightness(1)', 'brightness(1.8)', 'brightness(1)'],
                      scale: [1, 1.2, 1],
                    } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    {i < stars ? '⭐' : '☆'}
                  </motion.span>
                </motion.button>
              ))}
            </div>
          </TrackerSection>

          {/* ── HEARTS ── */}
          <TrackerSection
            title="💖 Hearts"
            subtitle={`Extra love moments (max ${limits.maxHearts})`}
            color="#ff6b9d"
          >
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              {Array.from({ length: limits.maxHearts }, (_, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleHeartClick(i + 1)}
                  style={{ fontSize: '2.8rem', background: 'none', border: 'none' }}
                >
                  <motion.span
                    animate={i < hearts ? {
                      scale: [1, 1.4, 1.2, 1],
                    } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    {i < hearts ? '💖' : '🤍'}
                  </motion.span>
                </motion.button>
              ))}
            </div>
          </TrackerSection>

          {/* ── ANGRY / BAD BEHAVIOUR ── */}
          <TrackerSection
            title="😤 Uh-oh Moments"
            subtitle={`Bad behaviour marks (max ${limits.maxAngry}) — deducts points`}
            color="#ff4444"
          >
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              {Array.from({ length: limits.maxAngry }, (_, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleAngryClick(i + 1)}
                  style={{ fontSize: '2.8rem', background: 'none', border: 'none' }}
                >
                  <motion.span
                    animate={i < angry ? {
                      rotate: [0, -15, 15, -10, 0],
                    } : {}}
                    transition={{ duration: 0.4 }}
                  >
                    {i < angry ? '😤' : '😶'}
                  </motion.span>
                </motion.button>
              ))}
            </div>
          </TrackerSection>

          {/* ── NOTE ── */}
          <motion.div
            className="glass-card"
            style={{
              padding: '20px',
              marginBottom: '20px',
              background: 'rgba(0,0,0,0.2)',
            }}
          >
            <label style={{ color: 'rgba(255,255,255,0.8)', fontWeight: 800, display: 'block', marginBottom: '10px' }}>
              📝 Daily Note (optional)
            </label>
            <textarea
              value={note}
              onChange={e => { setNote(e.target.value); setSaved(false); }}
              placeholder="What happened today? Any special moments? 🌟"
              rows={3}
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                padding: '12px',
                color: '#fff',
                fontSize: '0.95rem',
                resize: 'vertical',
                fontFamily: 'inherit',
              }}
            />
          </motion.div>

          {/* ── SAVE BUTTON ── */}
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 12px 40px rgba(255,215,0,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSave}
            disabled={saving}
            style={{
              width: '100%',
              padding: '20px',
              borderRadius: '100px',
              background: saved
                ? 'linear-gradient(135deg, #00c853, #69f0ae)'
                : 'linear-gradient(135deg, #ffd700, #ff6b00)',
              color: saved ? '#fff' : '#1a1a1a',
              fontWeight: 900,
              fontSize: '1.2rem',
              boxShadow: saved
                ? '0 8px 24px rgba(0,200,83,0.4)'
                : '0 8px 24px rgba(255,215,0,0.5)',
              transition: 'all 0.4s ease',
            }}
          >
            {saving ? '⏳ Saving...' : saved ? '✅ Saved! Update Entry' : '🚀 Save Today\'s Stars!'}
          </motion.button>

        </div>
      )}
    </div>
  );
}

function TrackerSection({ title, subtitle, color, children }) {
  return (
    <motion.div
      className="glass-card"
      style={{
        padding: '20px',
        marginBottom: '16px',
        background: 'rgba(0,0,0,0.2)',
        borderTop: `3px solid ${color}`,
      }}
    >
      <h3 style={{
        fontFamily: "'Fredoka One', cursive",
        color: '#fff',
        fontSize: '1.2rem',
        marginBottom: '4px',
      }}>{title}</h3>
      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', marginBottom: '16px' }}>{subtitle}</p>
      {children}
    </motion.div>
  );
}
