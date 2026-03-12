import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { LogOut, Trash2, CreditCard } from 'lucide-react';

export default function Settings() {
  const { user, logout, isDemoMode } = useAuth();

  const handleClearData = () => {
    if (confirm("Are you sure? This will delete all local data.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-slate-900">Settings</h1>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
        <div>
          <h2 className="text-lg font-semibold mb-1">Account</h2>
          <p className="text-sm text-slate-500">Manage your profile and subscription.</p>
        </div>

        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
          <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
            {user?.photoURL ? (
              <img src={user.photoURL} alt={user.displayName || 'User'} className="w-full h-full object-cover" />
            ) : (
              <span className="text-lg font-bold text-slate-500">
                {user?.displayName?.charAt(0) || 'U'}
              </span>
            )}
          </div>
          <div>
            <p className="font-medium text-slate-900">{user?.displayName || 'User'}</p>
            <p className="text-sm text-slate-500">{user?.email}</p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <h3 className="text-sm font-medium text-slate-900 mb-4">Subscription Plan</h3>
          <div className="flex items-center justify-between p-4 border border-blue-100 bg-blue-50 rounded-lg">
            <div>
              <p className="font-semibold text-blue-900">Family Plan</p>
              <p className="text-xs text-blue-700">$12/month</p>
            </div>
            <Button variant="outline" size="sm" className="border-blue-200 text-blue-700 hover:bg-blue-100">
              Manage
            </Button>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-4">
          <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50" onClick={handleClearData}>
            <Trash2 className="w-4 h-4 mr-2" />
            Clear Local Data (Debug)
          </Button>
          
          <Button variant="ghost" className="w-full justify-start" onClick={() => logout()}>
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>
      
      {isDemoMode && (
        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 text-sm text-yellow-800">
          <strong>Demo Mode Active:</strong> Firebase is not configured. Data is stored in your browser's local storage and will persist until you clear it or sign out.
        </div>
      )}
    </div>
  );
}
