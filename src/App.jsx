import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';

import Login        from './pages/Login';
import Dashboard    from './pages/Dashboard';
import ChildProfile from './pages/ChildProfile';
import DailyTracker from './pages/DailyTracker';
import CalendarView from './pages/CalendarView';
import ScratchCard  from './pages/ScratchCard';
import Settings     from './pages/Settings';

// Loading screen
function Loading() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '20px',
    }}>
      <div style={{ fontSize: '4rem', animation: 'spin-slow 1.5s linear infinite' }}>✨</div>
      <div className="spinner" />
      <p style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'Fredoka One', cursive", fontSize: '1.2rem' }}>
        Loading SparkleQuest...
      </p>
    </div>
  );
}

// Route guard — redirects to /login if not authenticated
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  if (!user) return <Navigate to="/login" replace />;
  return <DataProvider>{children}</DataProvider>;
}

// Public route — redirects to /dashboard if already logged in
function PublicRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />

          {/* Protected */}
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/settings"  element={<ProtectedRoute><Settings /></ProtectedRoute>} />

          {/* Child management */}
          <Route path="/child/new"        element={<ProtectedRoute><ChildProfile /></ProtectedRoute>} />
          <Route path="/child/:childId/edit" element={<ProtectedRoute><ChildProfile /></ProtectedRoute>} />

          {/* Tracking */}
          <Route path="/child/:childId/today"           element={<ProtectedRoute><DailyTracker /></ProtectedRoute>} />
          <Route path="/child/:childId/date/:dateStr"   element={<ProtectedRoute><DailyTracker /></ProtectedRoute>} />

          {/* Calendar / history */}
          <Route path="/child/:childId/calendar" element={<ProtectedRoute><CalendarView /></ProtectedRoute>} />

          {/* Scratch card / rewards */}
          <Route path="/child/:childId/scratch" element={<ProtectedRoute><ScratchCard /></ProtectedRoute>} />

          {/* Default */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
