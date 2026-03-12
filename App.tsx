import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import Layout from '@/components/Layout';
import Dashboard from '@/pages/Dashboard';
import Login from '@/pages/Login';
import SectionEditor from '@/pages/SectionEditor';
import MyWishes from '@/pages/MyWishes';
import EmergencyGuide from '@/pages/EmergencyGuide';

import Settings from '@/pages/Settings';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Layout>{children}</Layout>;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/sections/wishes" element={<Navigate to="/wishes" replace />} />
        
        <Route path="/sections/:id" element={
          <ProtectedRoute>
            <SectionEditor />
          </ProtectedRoute>
        } />
        
        <Route path="/wishes" element={
          <ProtectedRoute>
            <MyWishes />
          </ProtectedRoute>
        } />
        
        <Route path="/guide" element={
          <ProtectedRoute>
            <EmergencyGuide />
          </ProtectedRoute>
        } />

        <Route path="/settings" element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
