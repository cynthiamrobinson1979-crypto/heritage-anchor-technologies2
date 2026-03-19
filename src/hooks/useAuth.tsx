import React, { useState, useEffect, createContext, useContext } from 'react';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, User, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { UserProfile } from '@/types';
import { db } from '@/lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  isDemoMode: boolean;
  isPremium: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  signInWithGoogle: async () => { },
  logout: async () => { },
  isDemoMode: false,
  isPremium: false,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);

  const isPremium = profile?.subscriptionTier === 'premium' || profile?.subscriptionTier === 'platinum';

  useEffect(() => {
    if (!auth) {
      console.log("Firebase not configured, using demo mode");
      setIsDemoMode(true);
      setLoading(false);
      setProfile({
        uid: 'demo-user',
        email: 'demo@example.com',
        displayName: 'Demo User',
        subscriptionTier: 'free'
      });
      return;
    }

    const timeoutId = setTimeout(() => {
      if (loading) {
        console.warn("Auth initialization timed out, defaulting to non-loading state.");
        setLoading(false);
      }
    }, 8000);

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      clearTimeout(timeoutId);
      setUser(user);
      if (user && db) {
        // Fetch profile
        const profileRef = doc(db, 'users', user.uid);
        const profileSnap = await getDoc(profileRef);

        if (profileSnap.exists()) {
          setProfile(profileSnap.data() as UserProfile);
        } else {
          // Create default profile
          const newProfile: UserProfile = {
            uid: user.uid,
            email: user.email || '',
            displayName: user.displayName || 'User',
            subscriptionTier: 'free',
            lastActiveAt: new Date().toISOString()
          };
          await setDoc(profileRef, newProfile);
          setProfile(newProfile);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      unsubscribe();
      clearTimeout(timeoutId);
    };
  }, []);

  const signInWithGoogle = async () => {
    if (isDemoMode) {
      // Mock login for demo
      const demoUser = {
        uid: 'demo-user',
        displayName: 'Demo User',
        email: 'demo@example.com',
        photoURL: 'https://picsum.photos/200',
      } as User;
      setUser(demoUser);
      setProfile({
        uid: 'demo-user',
        email: 'demo@example.com',
        displayName: 'Demo User',
        subscriptionTier: 'free'
      });
      return;
    }

    if (!auth) return;
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Error signing in with Google", error);
    }
  };

  const logout = async () => {
    if (isDemoMode) {
      setUser(null);
      setProfile(null);
      return;
    }
    if (!auth) return;
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signInWithGoogle, logout, isDemoMode, isPremium }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
