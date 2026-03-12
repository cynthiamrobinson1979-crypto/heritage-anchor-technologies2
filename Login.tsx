import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Navigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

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
          <div className="bg-blue-100 p-4 rounded-full">
            <ShieldCheck className="w-12 h-12 text-blue-600" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-slate-900">Emergency Binder</h1>
        <p className="text-slate-500">
          Securely organize your family's critical information and final wishes.
        </p>

        <div className="space-y-4 pt-4">
          <Button onClick={signInWithGoogle} className="w-full py-6 text-lg bg-blue-600 hover:bg-blue-700">
            Sign in with Google
          </Button>
          <p className="text-xs text-slate-400 mt-4">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
