import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Navigate, Link } from 'react-router-dom';
import { Anchor } from 'lucide-react';

export default function Login() {
  const { user, signInWithGoogle, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50">Loading...</div>;
  }

  if (user) {
    return <Navigate to="/" />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center space-y-6">
        <div className="flex justify-center mb-4">
          <div className="bg-amber-100 p-4 rounded-full">
            <Anchor className="w-12 h-12 text-amber-500" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>
          Heritage Anchor
        </h1>
        <p className="text-slate-500">
          Securely organize your family's critical information and final wishes in The Legacy Vault.
        </p>

        <div className="space-y-4 pt-4">
          <Button onClick={signInWithGoogle} className="w-full py-6 text-lg bg-[#1a2744] hover:bg-[#2d4a7a] text-white">
            Sign in with Google
          </Button>
          <p className="text-xs text-slate-400 mt-4">
            By signing in, you agree to our{' '}
            <Link to="/terms" className="text-amber-600 hover:underline">Terms of Service</Link>{' '}
            and{' '}
            <Link to="/privacy" className="text-amber-600 hover:underline">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
