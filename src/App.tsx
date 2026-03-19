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
import Landing from '@/pages/Landing';
import Pricing from '@/pages/Pricing';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsOfService from '@/pages/TermsOfService';
import Checkout from '@/pages/Checkout';
import ConditionalRelease from '@/pages/ConditionalRelease';
import Onboarding from '@/pages/Onboarding';

interface EBState { hasError: boolean; error: string; }
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, EBState> {
  state: EBState = { hasError: false, error: '' };
  constructor(props: { children: React.ReactNode }) {
    super(props);
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message };
  }
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('APP_CRASH:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '2rem', fontFamily: 'monospace', background: '#1a2744', color: '#fff', minHeight: '100vh' }}>
          <h1 style={{ color: '#f59e0b' }}>⚠️ Heritage Anchor — Startup Error</h1>
          <p style={{ color: '#94a3b8' }}>The app encountered an error during initialization.</p>
          <pre style={{ background: '#0f172a', padding: '1rem', borderRadius: '8px', color: '#f87171', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
            {this.state.error}
          </pre>
          <p style={{ color: '#64748b', fontSize: '0.8rem' }}>Please contact support or check the browser console for details.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#1a2744] text-white">
      <div className="flex items-center gap-2 mb-4 animate-pulse">
        <div className="w-8 h-8 rounded-full border-4 border-amber-500 border-t-transparent animate-spin" />
        <span className="text-xl font-bold font-['Playfair_Display']">Heritage Anchor...</span>
      </div>
      <p className="text-blue-300 text-sm">Initializing Secure Legacy Vault</p>
    </div>
  );

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Layout>{children}</Layout>;
}

function AppRoutes() {
  const { user, loading } = useAuth();

  return (
    <Router>
      <Routes>
        <Route path="/" element={
          loading ? null : user ? <Navigate to="/dashboard" replace /> : <Landing />
        } />
        <Route path="/login" element={<Login />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/checkout" element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        } />

        <Route path="/dashboard" element={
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

        <Route path="/conditional-release" element={
          <ProtectedRoute>
            <ConditionalRelease />
          </ProtectedRoute>
        } />

        <Route path="/onboarding" element={
          <ProtectedRoute>
            <Onboarding />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppRoutes />
    </ErrorBoundary>
  );
}
