import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc,
  query, where, orderBy, onSnapshot, serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from './AuthContext';
import { DEFAULT_CONFIG } from '../utils/rewards';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const { user } = useAuth();
  const [children_, setChildren] = useState([]);
  const [config, setConfig] = useState(null);
  const [loadingData, setLoadingData] = useState(true);

  // Listen to children collection
  useEffect(() => {
    if (!user) { setChildren([]); setLoadingData(false); return; }

    const q = query(
      collection(db, 'users', user.uid, 'children'),
      orderBy('createdAt', 'asc')
    );
    const unsub = onSnapshot(q, (snap) => {
      setChildren(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoadingData(false);
    });
    return unsub;
  }, [user]);

  // Listen to config
  useEffect(() => {
    if (!user) { setConfig(null); return; }

    const ref = doc(db, 'users', user.uid, 'meta', 'config');
    const unsub = onSnapshot(ref, (snap) => {
      if (snap.exists()) {
        setConfig(snap.data());
      } else {
        // Create default config
        setDoc(ref, DEFAULT_CONFIG);
        setConfig(DEFAULT_CONFIG);
      }
    });
    return unsub;
  }, [user]);

  // ─── Children CRUD ───────────────────────────────────────────
  const addChild = async (childData) => {
    const ref = doc(collection(db, 'users', user.uid, 'children'));
    await setDoc(ref, { ...childData, createdAt: serverTimestamp() });
    return ref.id;
  };

  const updateChild = async (childId, data) => {
    await updateDoc(doc(db, 'users', user.uid, 'children', childId), data);
  };

  const deleteChild = async (childId) => {
    await deleteDoc(doc(db, 'users', user.uid, 'children', childId));
  };

  // ─── Daily Entries ───────────────────────────────────────────
  const saveEntry = async (childId, dateStr, entryData) => {
    // dateStr: 'YYYY-MM-DD'
    const ref = doc(db, 'users', user.uid, 'children', childId, 'entries', dateStr);
    await setDoc(ref, {
      ...entryData,
      date: dateStr,
      updatedAt: serverTimestamp(),
    }, { merge: true });
  };

  const getEntries = async (childId, year, month) => {
    // month: 1-indexed
    const startDate = `${year}-${String(month).padStart(2, '0')}-01`;
    const endDate = `${year}-${String(month).padStart(2, '0')}-31`;
    const q = query(
      collection(db, 'users', user.uid, 'children', childId, 'entries'),
      where('date', '>=', startDate),
      where('date', '<=', endDate)
    );
    const snap = await getDocs(q);
    const result = {};
    snap.docs.forEach(d => { result[d.id] = d.data(); });
    return result;
  };

  const getEntry = async (childId, dateStr) => {
    const ref = doc(db, 'users', user.uid, 'children', childId, 'entries', dateStr);
    const snap = await getDoc(ref);
    return snap.exists() ? snap.data() : null;
  };

  // ─── Config ──────────────────────────────────────────────────
  const updateConfig = async (newConfig) => {
    const ref = doc(db, 'users', user.uid, 'meta', 'config');
    await setDoc(ref, newConfig, { merge: true });
  };

  // ─── Scratch Cards ───────────────────────────────────────────
  const saveScratchResult = async (childId, yearMonth, result) => {
    const ref = doc(db, 'users', user.uid, 'children', childId, 'scratches', yearMonth);
    await setDoc(ref, { ...result, revealedAt: serverTimestamp() });
  };

  const getScratchResult = async (childId, yearMonth) => {
    const ref = doc(db, 'users', user.uid, 'children', childId, 'scratches', yearMonth);
    const snap = await getDoc(ref);
    return snap.exists() ? snap.data() : null;
  };

  return (
    <DataContext.Provider value={{
      children: children_,
      config,
      loadingData,
      addChild,
      updateChild,
      deleteChild,
      saveEntry,
      getEntries,
      getEntry,
      updateConfig,
      saveScratchResult,
      getScratchResult,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
