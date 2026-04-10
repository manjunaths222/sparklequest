import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { DEFAULT_GIFTS, DEFAULT_TARGETS } from '../utils/rewards';

const GIFT_EMOJIS = ['📚','🎨','✏️','🖊️','🧸','🎮','🧩','⭐','🎯','🎪','🎭','🎬','🍕','🍦','🎂','🧁','🎈','🎁','🚀','🌟','💎','🏆'];
const TARGET_EMOJIS = ['🌳','🥾','🍽️','🎬','🎡','🛍️','🚗','🎢','🏖️','⛰️','🎠','🎯','🏊','🎃','🌈','🎆'];

export default function Settings() {
  const navigate = useNavigate();
  const { config, updateConfig } = useData();

  const [gifts, setGifts] = useState([]);
  const [targets, setTargets] = useState([]);
  const [maxStars, setMaxStars] = useState(5);
  const [maxHearts, setMaxHearts] = useState(3);
  const [maxAngry, setMaxAngry] = useState(3);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('scoring');

  useEffect(() => {
    if (config) {
      setGifts(config.gifts || DEFAULT_GIFTS);
      setTargets(config.targets || DEFAULT_TARGETS);
      setMaxStars(config.limits?.maxStars ?? 5);
      setMaxHearts(config.limits?.maxHearts ?? 3);
      setMaxAngry(config.limits?.maxAngry ?? 3);
    }
  }, [config]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateConfig({
        gifts,
        targets,
        limits: { maxStars, maxHearts, maxAngry },
        scoring: {
          starPoints: 2,
          heartPoints: 1,
          angryPoints: -1,
        },
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const addGift = () => {
    setGifts(g => [...g, { id: `gift_${Date.now()}`, label: 'New Gift', emoji: '🎁', color: '#7c3aed' }]);
  };

  const updateGift = (id, field, val) => {
    setGifts(g => g.map(item => item.id === id ? { ...item, [field]: val } : item));
  };

  const removeGift = (id) => {
    setGifts(g => g.filter(item => item.id !== id));
  };

  const addTarget = () => {
    const nextTier = targets.length > 0 ? Math.max(...targets.map(t => t.tier)) + 1 : 0;
    setTargets(t => [...t, { id: `target_${Date.now()}`, label: 'New Reward', emoji: '🎯', tier: nextTier, color: '#7c3aed' }]);
  };

  const updateTarget = (id, field, val) => {
    setTargets(t => t.map(item => item.id === id ? { ...item, [field]: val } : item));
  };

  const removeTarget = (id) => {
    setTargets(t => t.filter(item => item.id !== id));
  };

  const resetDefaults = () => {
    setGifts(DEFAULT_GIFTS);
    setTargets(DEFAULT_TARGETS);
    setMaxStars(5);
    setMaxHearts(3);
    setMaxAngry(3);
  };

  const TABS = [
    { id: 'scoring', label: '⭐ Scoring', icon: '⭐' },
    { id: 'gifts', label: '🎁 Gifts', icon: '🎁' },
    { id: 'targets', label: '🏆 Targets', icon: '🏆' },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      padding: '0 0 80px',
    }}>
      {/* Header */}
      <div style={{
        background: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/dashboard')}
          style={{
            background: 'rgba(255,255,255,0.1)',
            border: 'none',
            borderRadius: '50%',
            width: 40, height: 40,
            color: '#fff', fontSize: '1.2rem',
          }}
        >←</motion.button>
        <h1 style={{
          fontFamily: "'Fredoka One', cursive",
          color: '#fff', fontSize: '1.4rem',
          flex: 1,
        }}>⚙️ Settings & Config</h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSave}
          disabled={saving}
          style={{
            background: saved
              ? 'linear-gradient(135deg, #00c853, #69f0ae)'
              : 'linear-gradient(135deg, #7c3aed, #ec4899)',
            color: '#fff',
            padding: '10px 20px',
            borderRadius: '100px',
            fontWeight: 800,
            fontSize: '0.9rem',
            opacity: saving ? 0.7 : 1,
          }}
        >
          {saving ? '⏳' : saved ? '✅ Saved!' : '💾 Save'}
        </motion.button>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex',
        gap: '8px',
        padding: '16px 20px 0',
        maxWidth: 600,
        margin: '0 auto',
      }}>
        {TABS.map(tab => (
          <motion.button
            key={tab.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1,
              padding: '12px 8px',
              borderRadius: '14px',
              background: activeTab === tab.id
                ? 'linear-gradient(135deg, #7c3aed, #ec4899)'
                : 'rgba(255,255,255,0.08)',
              border: activeTab === tab.id
                ? 'none'
                : '1px solid rgba(255,255,255,0.12)',
              color: '#fff',
              fontWeight: 800,
              fontSize: '0.85rem',
              boxShadow: activeTab === tab.id ? '0 4px 16px rgba(124,58,237,0.4)' : 'none',
            }}
          >{tab.label}</motion.button>
        ))}
      </div>

      <div style={{ maxWidth: 600, margin: '0 auto', padding: '20px' }}>
        <AnimatePresence mode="wait">

          {/* ── SCORING TAB ── */}
          {activeTab === 'scoring' && (
            <motion.div
              key="scoring"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <SectionTitle>📊 Daily Limits</SectionTitle>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginTop: '-8px' }}>
                Set how many of each symbol can be given per day
              </p>

              <SliderSetting
                icon="⭐"
                label="Max Stars per day"
                sublabel={`Each star = +2 points`}
                value={maxStars}
                min={1} max={10}
                color="#ffd700"
                onChange={setMaxStars}
              />
              <SliderSetting
                icon="💖"
                label="Max Hearts per day"
                sublabel={`Each heart = +1 point`}
                value={maxHearts}
                min={1} max={10}
                color="#ff6b9d"
                onChange={setMaxHearts}
              />
              <SliderSetting
                icon="😤"
                label="Max Uh-oh moments per day"
                sublabel={`Each mark = -1 point`}
                value={maxAngry}
                min={1} max={10}
                color="#ff4444"
                onChange={setMaxAngry}
              />

              <div style={{
                background: 'rgba(255,215,0,0.1)',
                border: '1px solid rgba(255,215,0,0.3)',
                borderRadius: '16px',
                padding: '16px',
              }}>
                <p style={{ color: '#ffd700', fontWeight: 700, fontSize: '0.9rem', marginBottom: '8px' }}>
                  📈 Max Daily Score
                </p>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>
                  With current settings: <strong style={{ color: '#fff' }}>{maxStars * 2 + maxHearts * 1} points</strong> max per day
                  (if no uh-oh moments)
                </p>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', marginTop: '4px' }}>
                  Monthly max: ~{(maxStars * 2 + maxHearts * 1) * 30} points
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={resetDefaults}
                style={{
                  padding: '12px',
                  borderRadius: '14px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px dashed rgba(255,255,255,0.2)',
                  color: 'rgba(255,255,255,0.5)',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                }}
              >
                🔄 Reset All Settings to Default
              </motion.button>
            </motion.div>
          )}

          {/* ── GIFTS TAB ── */}
          {activeTab === 'gifts' && (
            <motion.div
              key="gifts"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              <SectionTitle>🎁 Scratch Card Gift Pool</SectionTitle>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginTop: '-8px' }}>
                One random gift is drawn from this list at month end
              </p>

              {gifts.map((gift, i) => (
                <GiftEditor
                  key={gift.id}
                  item={gift}
                  emojiOptions={GIFT_EMOJIS}
                  onUpdate={(field, val) => updateGift(gift.id, field, val)}
                  onRemove={() => removeGift(gift.id)}
                  index={i}
                />
              ))}

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={addGift}
                style={{
                  padding: '14px',
                  borderRadius: '16px',
                  background: 'rgba(124,58,237,0.2)',
                  border: '2px dashed rgba(124,58,237,0.5)',
                  color: '#a78bfa',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                }}
              >
                + Add New Gift
              </motion.button>
            </motion.div>
          )}

          {/* ── TARGETS TAB ── */}
          {activeTab === 'targets' && (
            <motion.div
              key="targets"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              <SectionTitle>🏆 Activity Reward Targets</SectionTitle>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginTop: '-8px' }}>
                Ordered lowest (Tier 0) to highest. Monthly performance determines which target is unlocked.
              </p>

              {[...targets]
                .sort((a, b) => a.tier - b.tier)
                .map((target, i) => (
                  <TargetEditor
                    key={target.id}
                    item={target}
                    emojiOptions={TARGET_EMOJIS}
                    onUpdate={(field, val) => updateTarget(target.id, field, val)}
                    onRemove={() => removeTarget(target.id)}
                    index={i}
                  />
                ))}

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={addTarget}
                style={{
                  padding: '14px',
                  borderRadius: '16px',
                  background: 'rgba(236,72,153,0.2)',
                  border: '2px dashed rgba(236,72,153,0.5)',
                  color: '#f9a8d4',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                }}
              >
                + Add New Target
              </motion.button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────

function SectionTitle({ children }) {
  return (
    <h2 style={{
      fontFamily: "'Fredoka One', cursive",
      color: '#fff',
      fontSize: '1.3rem',
    }}>{children}</h2>
  );
}

function SliderSetting({ icon, label, sublabel, value, min, max, color, onChange }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.07)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: '16px',
      padding: '16px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', alignItems: 'center' }}>
        <div>
          <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>{icon} {label}</span>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>{sublabel}</p>
        </div>
        <div style={{
          background: `${color}30`,
          border: `2px solid ${color}`,
          borderRadius: '50%',
          width: 44, height: 44,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 900, color, fontSize: '1.2rem',
        }}>
          {value}
        </div>
      </div>
      <input
        type="range"
        min={min} max={max}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{
          width: '100%',
          accentColor: color,
          height: 6,
          cursor: 'pointer',
        }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem' }}>{min}</span>
        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem' }}>{max}</span>
      </div>
    </div>
  );
}

function GiftEditor({ item, emojiOptions, onUpdate, onRemove, index }) {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      style={{
        background: 'rgba(255,255,255,0.07)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: '16px',
        padding: '14px',
        display: 'flex',
        gap: '10px',
        alignItems: 'center',
      }}
    >
      {/* Emoji picker */}
      <div style={{ position: 'relative' }}>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowEmojiPicker(p => !p)}
          style={{
            background: `${item.color}30`,
            border: `2px solid ${item.color}60`,
            borderRadius: '12px',
            width: 48, height: 48,
            fontSize: '1.6rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >{item.emoji}</motion.button>
        <AnimatePresence>
          {showEmojiPicker && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                zIndex: 50,
                background: '#1a1a2e',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                padding: '10px',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '6px',
                width: 200,
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
              }}
            >
              {emojiOptions.map(e => (
                <button
                  key={e}
                  onClick={() => { onUpdate('emoji', e); setShowEmojiPicker(false); }}
                  style={{
                    background: 'none', border: 'none',
                    fontSize: '1.4rem', cursor: 'pointer',
                    padding: '4px',
                    borderRadius: '6px',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={ev => ev.target.style.background = 'rgba(255,255,255,0.1)'}
                  onMouseLeave={ev => ev.target.style.background = 'none'}
                >{e}</button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Label input */}
      <input
        value={item.label}
        onChange={e => onUpdate('label', e.target.value)}
        placeholder="Gift name..."
        style={{
          flex: 1,
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: '10px',
          padding: '8px 12px',
          color: '#fff',
          fontSize: '0.9rem',
          fontWeight: 600,
        }}
      />

      {/* Remove */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={onRemove}
        style={{
          background: 'rgba(255,80,80,0.1)',
          border: '1px solid rgba(255,80,80,0.3)',
          borderRadius: '10px',
          width: 36, height: 36,
          color: '#ff8080',
          fontSize: '1rem',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >✕</motion.button>
    </motion.div>
  );
}

function TargetEditor({ item, emojiOptions, onUpdate, onRemove, index }) {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const TIER_COLORS = ['#ff4444','#ff8f00','#ffd700','#00d4ff','#7c3aed','#ec4899','#00c853','#ff6b9d'];
  const tierColor = TIER_COLORS[item.tier % TIER_COLORS.length];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      style={{
        background: 'rgba(255,255,255,0.07)',
        border: `1px solid ${tierColor}40`,
        borderRadius: '16px',
        padding: '14px',
      }}
    >
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
        {/* Emoji */}
        <div style={{ position: 'relative' }}>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowEmojiPicker(p => !p)}
            style={{
              background: `${tierColor}30`,
              border: `2px solid ${tierColor}60`,
              borderRadius: '12px',
              width: 48, height: 48,
              fontSize: '1.6rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >{item.emoji}</motion.button>
          <AnimatePresence>
            {showEmojiPicker && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                style={{
                  position: 'absolute',
                  top: '100%', left: 0,
                  zIndex: 50,
                  background: '#1a1a2e',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  padding: '10px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '6px',
                  width: 200,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                }}
              >
                {emojiOptions.map(e => (
                  <button
                    key={e}
                    onClick={() => { onUpdate('emoji', e); setShowEmojiPicker(false); }}
                    style={{
                      background: 'none', border: 'none',
                      fontSize: '1.4rem', cursor: 'pointer',
                      padding: '4px', borderRadius: '6px',
                    }}
                  >{e}</button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Label */}
        <input
          value={item.label}
          onChange={e => onUpdate('label', e.target.value)}
          placeholder="Target name..."
          style={{
            flex: 1,
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '10px',
            padding: '8px 12px',
            color: '#fff',
            fontSize: '0.9rem',
            fontWeight: 600,
          }}
        />

        {/* Remove */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onRemove}
          style={{
            background: 'rgba(255,80,80,0.1)',
            border: '1px solid rgba(255,80,80,0.3)',
            borderRadius: '10px',
            width: 36, height: 36,
            color: '#ff8080', fontSize: '1rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >✕</motion.button>
      </div>

      {/* Tier slider */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
          Tier:
        </span>
        <input
          type="range"
          min={0} max={7}
          value={item.tier}
          onChange={e => onUpdate('tier', Number(e.target.value))}
          style={{ flex: 1, accentColor: tierColor, cursor: 'pointer' }}
        />
        <div style={{
          background: `${tierColor}30`,
          border: `2px solid ${tierColor}`,
          borderRadius: '100px',
          padding: '3px 12px',
          color: tierColor,
          fontWeight: 800,
          fontSize: '0.85rem',
          whiteSpace: 'nowrap',
        }}>
          T{item.tier}
        </div>
      </div>
    </motion.div>
  );
}
