import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { useData } from '../contexts/DataContext';
import { getTheme } from '../utils/themes';
import {
  calcMonthScore, getMonthTier, getMonthPercent,
  daysInMonth, toYearMonth,
} from '../utils/scoring';
import { pickRandomGift, getTargetForTier, DEFAULT_GIFTS, DEFAULT_TARGETS } from '../utils/rewards';

const MONTHS = ['January','February','March','April','May','June',
  'July','August','September','October','November','December'];

// ── Canvas scratch card ───────────────────────────────────────
function ScratchCanvas({ onRevealed, coverColor }) {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [scratchPct, setScratchPct] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = coverColor || '#c0a060';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add shimmer pattern
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    for (let i = 0; i < canvas.width; i += 20) {
      for (let j = 0; j < canvas.height; j += 20) {
        ctx.fillRect(i, j, 10, 10);
      }
    }

    // Scratch text hint
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.font = 'bold 18px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ SCRATCH HERE! ✨', canvas.width / 2, canvas.height / 2 - 10);
    ctx.font = '14px Nunito, sans-serif';
    ctx.fillText('Use your finger or mouse', canvas.width / 2, canvas.height / 2 + 16);
  }, [coverColor]);

  const scratch = useCallback((x, y) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();

    // Calculate revealed percentage
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparent = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] < 128) transparent++;
    }
    const pct = Math.round((transparent / (canvas.width * canvas.height)) * 100);
    setScratchPct(pct);
    if (pct > 60 && !revealed) {
      setRevealed(true);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      onRevealed?.();
    }
  }, [revealed, onRevealed]);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if (e.touches) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  return (
    <div style={{ position: 'relative' }}>
      <canvas
        ref={canvasRef}
        width={340}
        height={200}
        className="scratch-canvas"
        style={{ width: '100%', maxWidth: 340, height: 'auto', borderRadius: 20, display: 'block', margin: '0 auto' }}
        onMouseDown={e => { setIsDrawing(true); const p = getPos(e, canvasRef.current); scratch(p.x, p.y); }}
        onMouseMove={e => { if (!isDrawing) return; const p = getPos(e, canvasRef.current); scratch(p.x, p.y); }}
        onMouseUp={() => setIsDrawing(false)}
        onMouseLeave={() => setIsDrawing(false)}
        onTouchStart={e => { e.preventDefault(); setIsDrawing(true); const p = getPos(e, canvasRef.current); scratch(p.x, p.y); }}
        onTouchMove={e => { e.preventDefault(); if (!isDrawing) return; const p = getPos(e, canvasRef.current); scratch(p.x, p.y); }}
        onTouchEnd={() => setIsDrawing(false)}
      />
      {!revealed && scratchPct > 0 && (
        <div style={{
          position: 'absolute',
          bottom: 8,
          right: 8,
          background: 'rgba(0,0,0,0.5)',
          borderRadius: '100px',
          padding: '3px 10px',
          color: '#fff',
          fontSize: '0.75rem',
          fontWeight: 700,
        }}>
          {scratchPct}% scratched
        </div>
      )}
    </div>
  );
}

// ── Tier progress display ─────────────────────────────────────
const TIER_LABELS = ['Trying 🌱', 'Getting There 🌿', 'Good Job 🌟', 'Great! ⭐', 'Amazing! 🏆', 'LEGENDARY! 👑'];
const TIER_COLORS = ['#ff4444', '#ff8f00', '#ffd700', '#00d4ff', '#7c3aed', '#ec4899'];

export default function ScratchCard() {
  const { childId } = useParams();
  const navigate = useNavigate();
  const { children, getEntries, config, saveScratchResult, getScratchResult } = useData();

  const child = children.find(c => c.id === childId);
  const theme = getTheme(child?.theme || 'jungle');
  const gifts = config?.gifts || DEFAULT_GIFTS;
  const targets = config?.targets || DEFAULT_TARGETS;

  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth() + 1);

  const [entries, setEntries] = useState({});
  const [loading, setLoading] = useState(true);
  const [scratchResult, setScratchResult] = useState(null);
  const [existingResult, setExistingResult] = useState(null);
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const [targetRevealed, setTargetRevealed] = useState(false);
  const [showFullReveal, setShowFullReveal] = useState(false);

  const yearMonth = `${viewYear}-${String(viewMonth).padStart(2, '0')}`;

  useEffect(() => {
    if (!childId) return;
    setLoading(true);
    Promise.all([
      getEntries(childId, viewYear, viewMonth),
      getScratchResult(childId, yearMonth),
    ]).then(([entriesData, existing]) => {
      setEntries(entriesData);
      if (existing) {
        setExistingResult(existing);
        setScratchRevealed(true);
        setTargetRevealed(true);
      } else {
        // Pre-generate result
        const score = calcMonthScore(entriesData);
        const days = daysInMonth(viewYear, viewMonth);
        const tier = getMonthTier(score, days);
        const gift = pickRandomGift(gifts);
        const target = getTargetForTier(targets, tier);
        setScratchResult({ gift, target, score, tier, days });
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [childId, viewYear, viewMonth]);

  const monthScore = existingResult?.score ?? calcMonthScore(entries);
  const days = daysInMonth(viewYear, viewMonth);
  const tier = existingResult?.tier ?? getMonthTier(monthScore, days);
  const monthPct = getMonthPercent(monthScore, Object.keys(entries).length || days);
  const trackedDays = Object.keys(entries).length;

  const handleGiftRevealed = async () => {
    setScratchRevealed(true);
    confetti({ particleCount: 150, spread: 80, origin: { x: 0.5, y: 0.6 }, colors: ['#ffd700','#ff6b9d','#7c3aed','#00d4ff'] });
    if (!existingResult && scratchResult) {
      await saveScratchResult(childId, yearMonth, scratchResult);
      setExistingResult(scratchResult);
    }
  };

  const handleTargetRevealed = () => {
    setTargetRevealed(true);
    setTimeout(() => {
      confetti({ particleCount: 200, spread: 100, origin: { x: 0.5, y: 0.5 }, shapes: ['star'], colors: ['#ffd700','#ff6b9d','#7c3aed'] });
    }, 300);
    setShowFullReveal(true);
  };

  const result = existingResult || scratchResult;

  return (
    <div style={{
      minHeight: '100vh',
      background: theme.bgGradient,
      padding: '0 0 40px',
    }}>
      {/* Full reveal modal */}
      <AnimatePresence>
        {showFullReveal && result && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(0,0,0,0.9)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              zIndex: 1000, padding: '20px',
            }}
            onClick={() => setShowFullReveal(false)}
          >
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', bounce: 0.5 }}
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
                borderRadius: '32px',
                padding: '48px 32px',
                textAlign: 'center',
                maxWidth: 400,
                width: '100%',
                boxShadow: '0 20px 60px rgba(124,58,237,0.6)',
              }}
              onClick={e => e.stopPropagation()}
            >
              <motion.div
                animate={{ rotate: [0, 15, -15, 10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{ fontSize: '4rem', marginBottom: '12px' }}
              >{result.target?.emoji}</motion.div>

              <h2 style={{
                fontFamily: "'Fredoka One', cursive",
                fontSize: '2.2rem', color: '#fff',
                marginBottom: '8px',
                textShadow: '0 2px 12px rgba(0,0,0,0.3)',
              }}>
                🎉 You EARNED IT! 🎉
              </h2>

              <div style={{
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '20px',
                padding: '16px',
                marginBottom: '16px',
              }}>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginBottom: '4px' }}>This month's big reward:</p>
                <p style={{ color: '#fff', fontWeight: 900, fontSize: '1.4rem', fontFamily: "'Fredoka One', cursive" }}>
                  {result.target?.label}
                </p>
              </div>

              <div style={{
                background: 'rgba(255,255,255,0.15)',
                borderRadius: '16px',
                padding: '12px',
                marginBottom: '20px',
              }}>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', marginBottom: '4px' }}>Scratch card gift:</p>
                <p style={{ color: '#ffd700', fontWeight: 800, fontSize: '1.1rem' }}>
                  {result.gift?.emoji} {result.gift?.label}
                </p>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <div style={{
                  display: 'inline-block',
                  background: TIER_COLORS[tier],
                  borderRadius: '100px',
                  padding: '8px 24px',
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: '1rem',
                }}>
                  {TIER_LABELS[tier]} — Tier {tier + 1}/6
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowFullReveal(false)}
                style={{
                  background: 'rgba(255,255,255,0.25)',
                  border: '2px solid rgba(255,255,255,0.5)',
                  color: '#fff',
                  padding: '12px 32px',
                  borderRadius: '100px',
                  fontWeight: 800,
                  fontSize: '1rem',
                }}
              >Woohoo! 🎊</motion.button>
            </motion.div>
          </motion.div>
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
            width: 40, height: 40,
            color: '#fff', fontSize: '1.2rem',
          }}
        >←</motion.button>
        <h1 style={{
          fontFamily: "'Fredoka One', cursive",
          color: '#fff', fontSize: '1.3rem',
        }}>
          🎁 {child?.name}'s Rewards
        </h1>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
          <div className="spinner" />
        </div>
      ) : (
        <div style={{ maxWidth: 480, margin: '0 auto', padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Month selector */}
          <motion.div
            className="glass-card"
            style={{
              padding: '16px 20px',
              background: 'rgba(0,0,0,0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setScratchRevealed(false); setTargetRevealed(false);
                setExistingResult(null);
                if (viewMonth === 1) { setViewYear(y => y - 1); setViewMonth(12); }
                else setViewMonth(m => m - 1);
              }}
              style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: 36, height: 36, color: '#fff', fontSize: '1rem' }}
            >‹</motion.button>
            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontFamily: "'Fredoka One', cursive", color: '#fff', fontSize: '1.3rem' }}>
                {MONTHS[viewMonth - 1]} {viewYear}
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>
                {trackedDays} / {days} days tracked
              </p>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setScratchRevealed(false); setTargetRevealed(false);
                setExistingResult(null);
                if (viewMonth === 12) { setViewYear(y => y + 1); setViewMonth(1); }
                else setViewMonth(m => m + 1);
              }}
              style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: 36, height: 36, color: '#fff', fontSize: '1rem' }}
            >›</motion.button>
          </motion.div>

          {/* Monthly performance summary */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ padding: '24px', background: 'rgba(0,0,0,0.25)', textAlign: 'center' }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              style={{ fontSize: '3.5rem', marginBottom: '8px' }}
            >
              {theme.characters[tier >= 4 ? 'superstar' : tier >= 2 ? 'great' : 'okay'].emoji}
            </motion.div>
            <h3 style={{ fontFamily: "'Fredoka One', cursive", color: '#fff', fontSize: '1.5rem', marginBottom: '8px' }}>
              {TIER_LABELS[tier]}
            </h3>

            {/* Score stats */}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '16px', flexWrap: 'wrap' }}>
              <StatBadge label="Score" value={`${monthScore > 0 ? '+' : ''}${monthScore}`} color="#ffd700" />
              <StatBadge label="Progress" value={`${monthPct}%`} color="#00d4ff" />
              <StatBadge label="Tier" value={`${tier + 1}/6`} color={TIER_COLORS[tier]} />
            </div>

            {/* Progress bar */}
            <div className="progress-bar-track" style={{ marginBottom: '8px' }}>
              <motion.div
                className="progress-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(monthPct, 100)}%` }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                style={{ background: `linear-gradient(90deg, ${TIER_COLORS[Math.max(0, tier - 1)]}, ${TIER_COLORS[tier]})` }}
              />
            </div>

            {/* Tier ladder */}
            <div style={{ display: 'flex', gap: '4px', justifyContent: 'center', marginTop: '12px' }}>
              {TIER_LABELS.map((label, i) => (
                <motion.div
                  key={i}
                  animate={i === tier ? { scale: [1, 1.15, 1] } : {}}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  style={{
                    flex: 1,
                    height: 8,
                    borderRadius: '100px',
                    background: i <= tier ? TIER_COLORS[i] : 'rgba(255,255,255,0.1)',
                    transition: 'all 0.5s ease',
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* ── SCRATCH CARD (Gift) ── */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ padding: '24px', background: 'rgba(0,0,0,0.3)' }}
          >
            <h3 style={{
              fontFamily: "'Fredoka One', cursive",
              color: '#fff', fontSize: '1.3rem',
              textAlign: 'center', marginBottom: '6px',
            }}>
              🎁 Scratch Your Gift!
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem', textAlign: 'center', marginBottom: '20px' }}>
              Scratch away the gold to reveal your prize!
            </p>

            {/* Prize behind scratch */}
            <div style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', marginBottom: '16px' }}>
              {/* Prize layer (behind) */}
              <div style={{
                background: 'linear-gradient(135deg, #1a1a2e, #2d1b69)',
                padding: '32px 20px',
                textAlign: 'center',
                borderRadius: '20px',
                border: `2px solid ${result?.gift?.color || '#ffd700'}60`,
              }}>
                {scratchRevealed ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', bounce: 0.6 }}
                  >
                    <div style={{ fontSize: '4rem', marginBottom: '10px' }}>{result?.gift?.emoji}</div>
                    <p style={{
                      fontFamily: "'Fredoka One', cursive",
                      color: '#fff', fontSize: '1.4rem',
                    }}>{result?.gift?.label}</p>
                  </motion.div>
                ) : (
                  <div style={{ height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem' }}>Prize hidden here...</p>
                  </div>
                )}
              </div>

              {/* Scratch overlay */}
              {!scratchRevealed && (
                <div style={{ position: 'absolute', inset: 0 }}>
                  <ScratchCanvas
                    onRevealed={handleGiftRevealed}
                    coverColor="#c0a040"
                  />
                </div>
              )}
            </div>

            {scratchRevealed && !existingResult?.revealedAt && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  textAlign: 'center',
                  background: 'rgba(255,215,0,0.15)',
                  border: '1px solid rgba(255,215,0,0.3)',
                  borderRadius: '12px',
                  padding: '10px',
                  color: '#ffd700',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                }}
              >
                🎊 Gift saved! Show this to your kid!
              </motion.div>
            )}
          </motion.div>

          {/* ── TARGET / ACTIVITY REWARD ── */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{ padding: '24px', background: 'rgba(0,0,0,0.3)' }}
          >
            <h3 style={{
              fontFamily: "'Fredoka One', cursive",
              color: '#fff', fontSize: '1.3rem',
              textAlign: 'center', marginBottom: '6px',
            }}>
              🏆 Monthly Activity Reward!
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem', textAlign: 'center', marginBottom: '20px' }}>
              Based on {child?.name}'s monthly performance
            </p>

            {!targetRevealed ? (
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: `0 8px 32px ${TIER_COLORS[tier]}60` }}
                whileTap={{ scale: 0.96 }}
                onClick={handleTargetRevealed}
                style={{
                  width: '100%',
                  padding: '20px',
                  borderRadius: '20px',
                  background: `linear-gradient(135deg, ${TIER_COLORS[Math.max(0, tier-1)]}, ${TIER_COLORS[tier]})`,
                  color: '#fff',
                  fontWeight: 900,
                  fontSize: '1.1rem',
                  boxShadow: `0 4px 20px ${TIER_COLORS[tier]}50`,
                }}
              >
                🎯 Reveal Activity Reward!
              </motion.button>
            ) : (
              <motion.div
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', bounce: 0.5 }}
                style={{ textAlign: 'center' }}
              >
                <motion.div
                  animate={{ y: [0, -12, 0], rotate: [0, 8, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ fontSize: '4.5rem', marginBottom: '12px' }}
                >
                  {result?.target?.emoji}
                </motion.div>
                <h4 style={{
                  fontFamily: "'Fredoka One', cursive",
                  color: '#fff', fontSize: '1.8rem',
                  marginBottom: '8px',
                }}>
                  {result?.target?.label}
                </h4>
                <div style={{
                  display: 'inline-block',
                  background: `${TIER_COLORS[tier]}30`,
                  border: `2px solid ${TIER_COLORS[tier]}`,
                  borderRadius: '100px',
                  padding: '6px 20px',
                  color: TIER_COLORS[tier],
                  fontWeight: 800,
                  marginBottom: '16px',
                }}>
                  {TIER_LABELS[tier]} Achievement!
                </div>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setShowFullReveal(true)}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '14px',
                    borderRadius: '100px',
                    background: 'linear-gradient(135deg, #ffd700, #ff6b00)',
                    color: '#1a1a1a',
                    fontWeight: 900,
                    fontSize: '1rem',
                    marginTop: '8px',
                  }}
                >
                  🎉 See Full Celebration!
                </motion.button>
              </motion.div>
            )}
          </motion.div>

          {/* Navigation */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(`/child/${childId}/calendar`)}
            style={{
              padding: '14px',
              borderRadius: '16px',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              fontWeight: 700,
              fontSize: '0.95rem',
            }}
          >
            📅 View Calendar History
          </motion.button>
        </div>
      )}
    </div>
  );
}

function StatBadge({ label, value, color }) {
  return (
    <div style={{
      background: `${color}20`,
      border: `1px solid ${color}40`,
      borderRadius: '12px',
      padding: '8px 16px',
      textAlign: 'center',
    }}>
      <div style={{ color, fontWeight: 900, fontSize: '1.1rem' }}>{value}</div>
      <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem' }}>{label}</div>
    </div>
  );
}
