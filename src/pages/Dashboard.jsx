import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { getTheme } from '../utils/themes';
import { toDateStr, toYearMonth, isLastDayOfMonth, calcDayScore } from '../utils/scoring';

const today = new Date();
const todayStr = toDateStr(today);
const thisMonth = toYearMonth(today);

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { children, loadingData } = useData();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleChildClick = (child) => {
    navigate(`/child/${child.id}/today`);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      padding: '0 0 100px',
    }}>
      {/* Header */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{
          background: 'rgba(255,255,255,0.07)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <motion.span
            animate={{ rotate: [0, 20, -20, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{ fontSize: '1.8rem' }}
          >✨</motion.span>
          <span style={{
            fontFamily: "'Fredoka One', cursive",
            fontSize: '1.6rem',
            background: 'linear-gradient(135deg, #ffd700, #ff6b9d)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>SparkleQuest</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
            Hi, {user?.displayName?.split(' ')[0]}! 👋
          </span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/settings')}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '50%',
              width: 40,
              height: 40,
              fontSize: '1.2rem',
              color: '#fff',
            }}
          >⚙️</motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={logout}
            style={{
              background: 'rgba(255,100,100,0.2)',
              border: '1px solid rgba(255,100,100,0.3)',
              borderRadius: '100px',
              padding: '8px 16px',
              color: '#ff9999',
              fontSize: '0.85rem',
              fontWeight: 700,
            }}
          >Sign Out</motion.button>
        </div>
      </motion.header>

      <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 20px' }}>
        {/* Page title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ marginBottom: '32px' }}
        >
          <h2 style={{
            fontFamily: "'Fredoka One', cursive",
            fontSize: '2rem',
            color: '#fff',
            marginBottom: '8px',
          }}>
            Your Little Stars 🌟
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem' }}>
            {today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </motion.div>

        {loadingData ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
            <div className="spinner" />
          </div>
        ) : children.length === 0 ? (
          /* Empty state */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card"
            style={{ padding: '60px 40px', textAlign: 'center' }}
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              style={{ fontSize: '5rem', marginBottom: '20px' }}
            >
              👶
            </motion.div>
            <h3 style={{
              fontFamily: "'Fredoka One', cursive",
              fontSize: '1.8rem',
              color: '#fff',
              marginBottom: '12px',
            }}>No Kids Yet!</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '32px' }}>
              Add your first child to start their SparkleQuest adventure!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/child/new')}
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
                color: '#fff',
                padding: '16px 40px',
                borderRadius: '100px',
                fontWeight: 800,
                fontSize: '1.1rem',
                boxShadow: '0 8px 24px rgba(124,58,237,0.5)',
              }}
            >
              + Add a Child ✨
            </motion.button>
          </motion.div>
        ) : (
          <>
            {/* Child cards grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '20px',
              marginBottom: '24px',
            }}>
              {children.map((child, i) => (
                <ChildCard
                  key={child.id}
                  child={child}
                  index={i}
                  onTrack={() => handleChildClick(child)}
                  onEdit={() => navigate(`/child/${child.id}/edit`)}
                  onCalendar={() => navigate(`/child/${child.id}/calendar`)}
                  onScratch={() => navigate(`/child/${child.id}/scratch`)}
                />
              ))}

              {/* Add child button */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: children.length * 0.1 + 0.2 }}
                whileHover={{ scale: 1.03 }}
                onClick={() => navigate('/child/new')}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '2px dashed rgba(255,255,255,0.2)',
                  borderRadius: '24px',
                  padding: '40px 24px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  minHeight: 200,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                }}
              >
                <div style={{ fontSize: '2.5rem' }}>➕</div>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 700 }}>Add a Child</p>
              </motion.div>
            </div>
          </>
        )}
      </div>

      {/* Bottom nav */}
      <BottomNav />
    </div>
  );
}

function ChildCard({ child, index, onTrack, onEdit, onCalendar, onScratch }) {
  const theme = getTheme(child.theme || 'jungle');
  const isLastDay = isLastDayOfMonth(today);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 + 0.2, type: 'spring', bounce: 0.3 }}
      style={{
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        position: 'relative',
      }}
    >
      {/* Theme gradient header */}
      <div style={{
        background: theme.bgGradient,
        padding: '24px',
        textAlign: 'center',
        position: 'relative',
      }}>
        {/* Decorations */}
        <div style={{
          position: 'absolute',
          top: 8,
          left: 12,
          fontSize: '1rem',
          opacity: 0.5,
          letterSpacing: '4px',
        }}>
          {theme.decoration.split('').slice(0, 3).join('')}
        </div>

        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{ fontSize: '3.5rem', marginBottom: '8px' }}
        >
          {theme.characters.good.emoji}
        </motion.div>

        <h3 style={{
          fontFamily: "'Fredoka One', cursive",
          fontSize: '1.6rem',
          color: '#fff',
          textShadow: '0 2px 8px rgba(0,0,0,0.3)',
          marginBottom: '4px',
        }}>
          {child.name}
        </h3>
        {child.age && (
          <span style={{
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '100px',
            padding: '3px 12px',
            color: '#fff',
            fontSize: '0.82rem',
            fontWeight: 700,
          }}>
            Age {child.age}
          </span>
        )}

        {/* Theme badge */}
        <div style={{
          position: 'absolute',
          top: 12,
          right: 12,
          background: 'rgba(255,255,255,0.2)',
          borderRadius: '100px',
          padding: '4px 10px',
          fontSize: '0.75rem',
          color: '#fff',
          fontWeight: 700,
        }}>
          {theme.emoji} {theme.name.split(' ').slice(1).join(' ')}
        </div>
      </div>

      {/* Card body */}
      <div style={{
        background: 'rgba(20,20,40,0.95)',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}>
        {/* Today track button */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onTrack}
          style={{
            background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
            color: '#fff',
            padding: '12px',
            borderRadius: '14px',
            fontWeight: 800,
            fontSize: '1rem',
            boxShadow: `0 4px 16px ${theme.primaryColor}60`,
          }}
        >
          ⭐ Track Today
        </motion.button>

        {/* Secondary buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
          <ActionBtn icon="📅" label="History" onClick={onCalendar} />
          <ActionBtn
            icon={isLastDay ? '🎁' : '🎯'}
            label={isLastDay ? 'Scratch!' : 'Progress'}
            onClick={onScratch}
            glow={isLastDay}
          />
          <ActionBtn icon="✏️" label="Edit" onClick={onEdit} />
        </div>
      </div>
    </motion.div>
  );
}

function ActionBtn({ icon, label, onClick, glow }) {
  return (
    <motion.button
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      style={{
        background: glow
          ? 'linear-gradient(135deg, #ffd700, #ff6b00)'
          : 'rgba(255,255,255,0.08)',
        border: glow
          ? '2px solid #ffd700'
          : '1px solid rgba(255,255,255,0.12)',
        borderRadius: '12px',
        padding: '10px 6px',
        color: '#fff',
        fontSize: '0.78rem',
        fontWeight: 700,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
        animation: glow ? 'pulse-glow 2s infinite' : 'none',
      }}
    >
      <span style={{ fontSize: '1.2rem' }}>{icon}</span>
      <span style={{ fontSize: '0.72rem' }}>{label}</span>
    </motion.button>
  );
}

function BottomNav() {
  const navigate = useNavigate();
  const items = [
    { icon: '🏠', label: 'Home', path: '/dashboard' },
    { icon: '⚙️', label: 'Settings', path: '/settings' },
  ];
  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      background: 'rgba(15,12,41,0.95)',
      backdropFilter: 'blur(20px)',
      borderTop: '1px solid rgba(255,255,255,0.1)',
      padding: '12px 24px',
      display: 'flex',
      justifyContent: 'center',
      gap: '48px',
    }}>
      {items.map(item => (
        <motion.button
          key={item.path}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate(item.path)}
          style={{
            background: 'none',
            color: 'rgba(255,255,255,0.6)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.75rem',
            fontWeight: 700,
          }}
        >
          <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
          {item.label}
        </motion.button>
      ))}
    </div>
  );
}
