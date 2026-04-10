import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { getTheme } from '../utils/themes';
import {
  toDateStr, calcDayScore, getMoodKey, calcMonthScore,
  getMonthPercent, daysInMonth, toYearMonth,
} from '../utils/scoring';

const MOOD_COLORS = {
  superstar: '#ffd700',
  great: '#00d4ff',
  good: '#4eff9a',
  okay: '#a78bfa',
  bad: '#ff8f00',
  terrible: '#ff4444',
};

const MOOD_EMOJIS = {
  superstar: '🌟',
  great: '😄',
  good: '😊',
  okay: '🙂',
  bad: '😠',
  terrible: '😡',
};

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export default function CalendarView() {
  const { childId } = useParams();
  const navigate = useNavigate();
  const { children, getEntries } = useData();

  const child = children.find(c => c.id === childId);
  const theme = getTheme(child?.theme || 'jungle');

  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth() + 1); // 1-indexed
  const [entries, setEntries] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState(null);

  const loadEntries = useCallback(async () => {
    if (!childId) return;
    setLoading(true);
    try {
      const data = await getEntries(childId, viewYear, viewMonth);
      setEntries(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [childId, viewYear, viewMonth]);

  useEffect(() => { loadEntries(); }, [loadEntries]);

  const prevMonth = () => {
    if (viewMonth === 1) { setViewYear(y => y - 1); setViewMonth(12); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 12) { setViewYear(y => y + 1); setViewMonth(1); }
    else setViewMonth(m => m + 1);
  };

  // Build calendar grid
  const firstDay = new Date(viewYear, viewMonth - 1, 1).getDay(); // 0=Sun
  const totalDays = daysInMonth(viewYear, viewMonth);
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= totalDays; d++) cells.push(d);

  const monthScore = calcMonthScore(entries);
  const monthPct = getMonthPercent(monthScore, Object.keys(entries).length || totalDays);
  const yearMonth = `${viewYear}-${String(viewMonth).padStart(2, '0')}`;

  const selectedDateStr = selectedDay
    ? `${viewYear}-${String(viewMonth).padStart(2, '0')}-${String(selectedDay).padStart(2, '0')}`
    : null;
  const selectedEntry = selectedDateStr ? entries[selectedDateStr] : null;

  return (
    <div style={{
      minHeight: '100vh',
      background: theme.bgGradient,
      padding: '0 0 40px',
    }}>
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
          }}
        >←</motion.button>
        <div style={{ flex: 1 }}>
          <h1 style={{
            fontFamily: "'Fredoka One', cursive",
            color: '#fff',
            fontSize: '1.3rem',
          }}>
            📅 {child?.name}'s Calendar
          </h1>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate(`/child/${childId}/today`)}
          style={{
            background: 'rgba(255,215,0,0.2)',
            border: '1px solid rgba(255,215,0,0.4)',
            borderRadius: '100px',
            padding: '8px 16px',
            color: '#ffd700',
            fontWeight: 800,
            fontSize: '0.85rem',
          }}
        >+ Today</motion.button>
      </div>

      <div style={{ maxWidth: 520, margin: '0 auto', padding: '20px' }}>

        {/* Month navigator */}
        <motion.div
          className="glass-card"
          style={{
            padding: '20px',
            marginBottom: '16px',
            background: 'rgba(0,0,0,0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={prevMonth}
            style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: 36, height: 36, color: '#fff', fontSize: '1rem' }}
          >‹</motion.button>

          <div style={{ textAlign: 'center' }}>
            <h2 style={{
              fontFamily: "'Fredoka One', cursive",
              color: '#fff',
              fontSize: '1.5rem',
            }}>
              {MONTHS[viewMonth - 1]} {viewYear}
            </h2>
            <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem' }}>
              {Object.keys(entries).length} days tracked • Score: {monthScore > 0 ? '+' : ''}{monthScore} pts
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={nextMonth}
            style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: 36, height: 36, color: '#fff', fontSize: '1rem' }}
          >›</motion.button>
        </motion.div>

        {/* Monthly progress bar */}
        <motion.div
          className="glass-card"
          style={{ padding: '16px 20px', marginBottom: '16px', background: 'rgba(0,0,0,0.2)' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: 'rgba(255,255,255,0.8)', fontWeight: 700, fontSize: '0.9rem' }}>
              Monthly Progress
            </span>
            <span style={{ color: '#ffd700', fontWeight: 800 }}>{monthPct}%</span>
          </div>
          <div className="progress-bar-track">
            <motion.div
              className="progress-bar-fill"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(monthPct, 100)}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              style={{
                background: monthPct >= 75
                  ? 'linear-gradient(90deg, #ffd700, #ff6b00)'
                  : monthPct >= 50
                    ? 'linear-gradient(90deg, #00d4ff, #7c3aed)'
                    : monthPct >= 25
                      ? 'linear-gradient(90deg, #4eff9a, #00d4ff)'
                      : 'linear-gradient(90deg, #ff4444, #ff8f00)',
              }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem' }}>0</span>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem' }}>Goal: {totalDays * 10} pts</span>
          </div>
        </motion.div>

        {/* Scratch card shortcut */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate(`/child/${childId}/scratch`)}
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
            color: '#fff',
            fontWeight: 800,
            fontSize: '0.95rem',
            marginBottom: '16px',
            boxShadow: '0 4px 20px rgba(124,58,237,0.4)',
          }}
        >
          🎁 View Monthly Rewards & Scratch Card
        </motion.button>

        {/* Calendar grid */}
        <motion.div
          className="glass-card"
          style={{ padding: '16px', background: 'rgba(0,0,0,0.25)' }}
        >
          {/* Weekday headers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
            {WEEKDAYS.map(d => (
              <div key={d} style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', fontWeight: 700, padding: '4px 0' }}>
                {d}
              </div>
            ))}
          </div>

          {/* Calendar cells */}
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '40px 0' }}>
              <div className="spinner" style={{ width: 40, height: 40, borderWidth: 4 }} />
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
              {cells.map((day, i) => {
                if (!day) return <div key={`empty-${i}`} />;

                const dateKey = `${viewYear}-${String(viewMonth).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const entry = entries[dateKey];
                const isToday_ = dateKey === toDateStr(new Date());
                const isFuture = new Date(dateKey + 'T12:00:00') > new Date();
                const mood = entry ? getMoodKey(entry) : null;
                const moodColor = mood ? MOOD_COLORS[mood] : null;
                const isSelected = selectedDay === day;

                return (
                  <motion.div
                    key={day}
                    whileHover={!isFuture ? { scale: 1.1 } : {}}
                    whileTap={!isFuture ? { scale: 0.9 } : {}}
                    onClick={() => {
                      if (isFuture) return;
                      setSelectedDay(day === selectedDay ? null : day);
                    }}
                    style={{
                      aspectRatio: '1',
                      borderRadius: '10px',
                      background: isSelected
                        ? 'rgba(255,255,255,0.3)'
                        : entry
                          ? `${moodColor}30`
                          : isToday_
                            ? 'rgba(255,255,255,0.15)'
                            : 'rgba(255,255,255,0.05)',
                      border: isSelected
                        ? '2px solid rgba(255,255,255,0.7)'
                        : isToday_
                          ? '2px solid rgba(255,255,255,0.4)'
                          : entry
                            ? `2px solid ${moodColor}80`
                            : '1px solid rgba(255,255,255,0.08)',
                      cursor: isFuture ? 'default' : 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '4px 2px',
                      opacity: isFuture ? 0.3 : 1,
                      transition: 'all 0.2s ease',
                      minHeight: '44px',
                    }}
                  >
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: isToday_ ? 900 : 600,
                      color: isToday_ ? '#ffd700' : 'rgba(255,255,255,0.8)',
                      lineHeight: 1,
                    }}>
                      {day}
                    </span>
                    {entry && (
                      <span style={{ fontSize: '0.9rem', lineHeight: 1, marginTop: '2px' }}>
                        {MOOD_EMOJIS[mood]}
                      </span>
                    )}
                    {entry && (
                      <span style={{
                        fontSize: '0.6rem',
                        color: moodColor,
                        fontWeight: 800,
                        lineHeight: 1,
                      }}>
                        {calcDayScore(entry) > 0 ? '+' : ''}{calcDayScore(entry)}
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Selected day detail */}
        <AnimatePresence>
          {selectedDay && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="glass-card"
              style={{
                marginTop: '16px',
                padding: '20px',
                background: 'rgba(0,0,0,0.3)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h3 style={{
                  fontFamily: "'Fredoka One', cursive",
                  color: '#fff',
                  fontSize: '1.1rem',
                }}>
                  {MONTHS[viewMonth - 1]} {selectedDay}, {viewYear}
                </h3>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => navigate(`/child/${childId}/date/${selectedDateStr}`)}
                  style={{
                    background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
                    border: 'none',
                    borderRadius: '100px',
                    padding: '6px 14px',
                    color: '#fff',
                    fontWeight: 800,
                    fontSize: '0.82rem',
                  }}
                >
                  {selectedEntry ? '✏️ Edit' : '+ Add Entry'}
                </motion.button>
              </div>

              {selectedEntry ? (
                <div>
                  <div style={{ display: 'flex', gap: '12px', marginBottom: '10px', flexWrap: 'wrap' }}>
                    <EntryBadge icon="⭐" value={selectedEntry.stars || 0} max={5} color="#ffd700" />
                    <EntryBadge icon="💖" value={selectedEntry.hearts || 0} max={3} color="#ff6b9d" />
                    <EntryBadge icon="😤" value={selectedEntry.angry || 0} max={3} color="#ff4444" />
                    <div style={{
                      background: calcDayScore(selectedEntry) >= 0 ? 'rgba(0,200,100,0.2)' : 'rgba(255,68,68,0.2)',
                      borderRadius: '100px',
                      padding: '4px 12px',
                      color: calcDayScore(selectedEntry) >= 0 ? '#4eff9a' : '#ff6b6b',
                      fontWeight: 800,
                      fontSize: '0.9rem',
                    }}>
                      {calcDayScore(selectedEntry) > 0 ? '+' : ''}{calcDayScore(selectedEntry)} pts
                    </div>
                  </div>
                  {selectedEntry.note && (
                    <p style={{
                      color: 'rgba(255,255,255,0.7)',
                      fontSize: '0.88rem',
                      fontStyle: 'italic',
                      background: 'rgba(255,255,255,0.08)',
                      padding: '10px',
                      borderRadius: '10px',
                    }}>
                      📝 {selectedEntry.note}
                    </p>
                  )}
                </div>
              ) : (
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
                  No entry for this day yet. Tap "+ Add Entry" to fill it in!
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Legend */}
        <div style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginTop: '16px',
          padding: '12px',
          background: 'rgba(0,0,0,0.15)',
          borderRadius: '16px',
        }}>
          {Object.entries(MOOD_EMOJIS).map(([key, emoji]) => (
            <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: MOOD_COLORS[key] }}>
              <span>{emoji}</span>
              <span style={{ textTransform: 'capitalize' }}>{key}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EntryBadge({ icon, value, max, color }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      background: `${color}20`,
      border: `1px solid ${color}40`,
      borderRadius: '100px',
      padding: '4px 12px',
      fontSize: '0.88rem',
    }}>
      <span>{icon}</span>
      <span style={{ color, fontWeight: 800 }}>{value}</span>
      <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem' }}>/{max}</span>
    </div>
  );
}
