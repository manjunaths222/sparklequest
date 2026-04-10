import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { THEME_LIST, getTheme } from '../utils/themes';

export default function ChildProfile() {
  const { childId } = useParams();
  console.log("childId", childId);
  const isNew = !childId || childId === 'new';
  const navigate = useNavigate();
  const { children, addChild, updateChild, deleteChild } = useData();

  const existing = !isNew ? children.find(c => c.id === childId) : null;

  const [name, setName] = useState(existing?.name || '');
  const [age, setAge] = useState(existing?.age || '');
  const [theme, setTheme] = useState(existing?.theme || 'jungle');
  const [gender, setGender] = useState(existing?.gender || '');
  const [saving, setSaving] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (existing) {
      setName(existing.name || '');
      setAge(existing.age || '');
      setTheme(existing.theme || 'jungle');
      setGender(existing.gender || '');
    }
  }, [existing]);

  const selectedTheme = getTheme(theme);

  const handleSave = async () => {
    if (!name.trim()) { setError('Please enter a name!'); return; }
    setSaving(true);
    try {
      const data = { name: name.trim(), age: age ? Number(age) : null, theme, gender };
      console.log("IsNew", isNew);
      if (isNew) {
        console.log("adding child");
        await addChild(data);
      } else {
        console.log("updating child");
        await updateChild(childId, data);
      }
      navigate('/dashboard');
    } catch (e) {
      console.error(e);
      setError('Could not save. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setSaving(true);
    try {
      await deleteChild(childId);
      navigate('/dashboard');
    } catch (e) {
      setError('Could not delete. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: selectedTheme.bgGradient,
      padding: '0 0 40px',
      transition: 'background 0.6s ease',
    }}>
      {/* Header */}
      <div style={{
        background: 'rgba(0,0,0,0.2)',
        backdropFilter: 'blur(10px)',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
      }}>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate(-1)}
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
        <h1 style={{
          fontFamily: "'Fredoka One', cursive",
          color: '#fff',
          fontSize: '1.5rem',
          textShadow: '0 2px 8px rgba(0,0,0,0.3)',
        }}>
          {isNew ? '✨ Add a Child' : '✏️ Edit Child'}
        </h1>
      </div>

      <div style={{ maxWidth: 560, margin: '0 auto', padding: '24px 20px' }}>
        {/* Character preview */}
        <motion.div
          className="glass-card"
          style={{
            padding: '32px',
            textAlign: 'center',
            marginBottom: '24px',
            background: 'rgba(0,0,0,0.3)',
          }}
        >
          <motion.div
            key={theme}
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            style={{ fontSize: '5rem', marginBottom: '12px' }}
          >
            {selectedTheme.characters.great.emoji}
          </motion.div>
          <p style={{
            fontFamily: "'Fredoka One', cursive",
            color: '#fff',
            fontSize: '1.3rem',
            textShadow: '0 2px 8px rgba(0,0,0,0.4)',
          }}>
            {name || 'Your Child'}'s Adventure
          </p>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', marginTop: '4px' }}>
            {selectedTheme.name}
          </p>
        </motion.div>

        {/* Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Name */}
          <FormField label="Child's Name 👶">
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Emma, Arjun..."
              maxLength={30}
              style={inputStyle}
            />
          </FormField>

          {/* Age */}
          <FormField label="Age 🎂">
            <input
              type="number"
              value={age}
              onChange={e => setAge(e.target.value)}
              placeholder="e.g. 7"
              min={1}
              max={18}
              style={inputStyle}
            />
          </FormField>

          {/* Gender */}
          <FormField label="Pronoun (optional)">
            <div style={{ display: 'flex', gap: '12px' }}>
              {[
                { value: 'boy', label: '👦 Boy' },
                { value: 'girl', label: '👧 Girl' },
                { value: '', label: '🧒 Prefer not to say' },
              ].map(opt => (
                <motion.button
                  key={opt.value}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setGender(opt.value)}
                  style={{
                    flex: 1,
                    padding: '12px 8px',
                    borderRadius: '14px',
                    background: gender === opt.value
                      ? 'rgba(255,255,255,0.3)'
                      : 'rgba(255,255,255,0.1)',
                    border: gender === opt.value
                      ? '2px solid rgba(255,255,255,0.6)'
                      : '1px solid rgba(255,255,255,0.2)',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                  }}
                >
                  {opt.label}
                </motion.button>
              ))}
            </div>
          </FormField>

          {/* Theme selector */}
          <FormField label="Adventure Theme 🎭">
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
              gap: '10px',
            }}>
              {THEME_LIST.map(t => (
                <motion.button
                  key={t.id}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setTheme(t.id)}
                  style={{
                    padding: '14px 10px',
                    borderRadius: '16px',
                    background: theme === t.id
                      ? t.bgGradient
                      : 'rgba(255,255,255,0.08)',
                    border: theme === t.id
                      ? '3px solid rgba(255,255,255,0.6)'
                      : '1px solid rgba(255,255,255,0.15)',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: theme === t.id ? '0 4px 20px rgba(0,0,0,0.4)' : 'none',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <span style={{ fontSize: '1.8rem' }}>{t.emoji}</span>
                  <span>{t.name.split(' ').slice(1).join(' ')}</span>
                </motion.button>
              ))}
            </div>
          </FormField>

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                color: '#ff6b6b',
                textAlign: 'center',
                fontWeight: 700,
                background: 'rgba(255,100,100,0.1)',
                padding: '10px',
                borderRadius: '10px',
                border: '1px solid rgba(255,100,100,0.3)',
              }}
            >
              ⚠️ {error}
            </motion.p>
          )}

          {/* Save button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSave}
            disabled={saving}
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
              color: '#fff',
              padding: '18px',
              borderRadius: '100px',
              fontWeight: 800,
              fontSize: '1.1rem',
              boxShadow: '0 8px 24px rgba(124,58,237,0.5)',
              opacity: saving ? 0.7 : 1,
            }}
          >
            {saving ? '⏳ Saving...' : isNew ? '🚀 Start Adventure!' : '💾 Save Changes'}
          </motion.button>

          {/* Delete button */}
          {!isNew && (
            <AnimatePresence>
              {!showDeleteConfirm ? (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowDeleteConfirm(true)}
                  style={{
                    background: 'rgba(255,80,80,0.1)',
                    border: '1px solid rgba(255,80,80,0.3)',
                    color: '#ff8080',
                    padding: '14px',
                    borderRadius: '100px',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                  }}
                >
                  🗑️ Remove This Child
                </motion.button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    background: 'rgba(255,80,80,0.15)',
                    border: '1px solid rgba(255,80,80,0.4)',
                    borderRadius: '20px',
                    padding: '20px',
                    textAlign: 'center',
                  }}
                >
                  <p style={{ color: '#ff8080', fontWeight: 700, marginBottom: '16px' }}>
                    ⚠️ Are you sure? This will delete all their data!
                  </p>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowDeleteConfirm(false)}
                      style={{
                        flex: 1,
                        padding: '12px',
                        borderRadius: '100px',
                        background: 'rgba(255,255,255,0.1)',
                        color: '#fff',
                        fontWeight: 700,
                      }}
                    >Cancel</motion.button>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={handleDelete}
                      style={{
                        flex: 1,
                        padding: '12px',
                        borderRadius: '100px',
                        background: 'linear-gradient(135deg, #ff4444, #ff8800)',
                        color: '#fff',
                        fontWeight: 700,
                      }}
                    >Yes, Delete!</motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <div>
      <label style={{
        display: 'block',
        color: 'rgba(255,255,255,0.8)',
        fontWeight: 800,
        marginBottom: '8px',
        fontSize: '0.95rem',
      }}>
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '14px 18px',
  borderRadius: '14px',
  background: 'rgba(255,255,255,0.12)',
  border: '1px solid rgba(255,255,255,0.2)',
  color: '#fff',
  fontSize: '1rem',
  fontWeight: 600,
  backdropFilter: 'blur(10px)',
};
