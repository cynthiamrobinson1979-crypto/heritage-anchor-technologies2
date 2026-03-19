import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { doc, getDoc, setDoc, updateDoc, collection, getDocs } from 'firebase/firestore';
import { useAuth } from './useAuth';
import { SectionData, SectionType } from '@/types';

const DEFAULT_SECTIONS: SectionData[] = [
  {
    id: 'medical',
    type: 'medical',
    title: 'Medical',
    lastUpdated: '',
    completionStatus: 0,
    data: {
      primaryCare: { name: '', phone: '', address: '' },
      allergies: [],
      medications: [],
      insurance: { provider: '', policyNumber: '', groupNumber: '' }
    }
  },
  {
    id: 'financial',
    type: 'financial',
    title: 'Financial',
    lastUpdated: '',
    completionStatus: 0,
    data: {
      banks: [{ name: '', accountType: 'checking', last4: '' }],
      insurancePolicies: []
    }
  },
  {
    id: 'household',
    type: 'household',
    title: 'Household',
    lastUpdated: '',
    completionStatus: 0,
    data: {
      address: '',
      wifi: { ssid: '', password: '' },
      utilities: []
    }
  },
  { id: 'kids', type: 'kids', title: 'Kids', lastUpdated: '', completionStatus: 0, data: {} },
  { id: 'pets', type: 'pets', title: 'Pets', lastUpdated: '', completionStatus: 0, data: {} },
  { id: 'legal', type: 'legal', title: 'Legal', lastUpdated: '', completionStatus: 0, data: {} },
  { id: 'digital', type: 'digital', title: 'Digital Accounts', lastUpdated: '', completionStatus: 0, data: {} },
  {
    id: 'wishes',
    type: 'wishes',
    title: 'My Wishes',
    lastUpdated: '',
    completionStatus: 0,
    data: {
      burialPreference: 'burial',
      funeralHome: { name: '', phone: '', address: '' },
      servicePreferences: { religious: false, songs: [], readings: [] },
      personalLetter: ''
    }
  },
];

export function useStore() {
  const { user, isDemoMode } = useAuth();
  const [sections, setSections] = useState<SectionData[]>(DEFAULT_SECTIONS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const loadData = async () => {
      setLoading(true);
      if (isDemoMode) {
        // Load from localStorage
        const stored = localStorage.getItem(`binder_${user.uid}`);
        if (stored) {
          setSections(JSON.parse(stored));
        }
      } else if (db) {
        // Load from Firestore
        try {
          const querySnapshot = await getDocs(collection(db, 'users', user.uid, 'sections'));
          const loadedSections: SectionData[] = [];
          querySnapshot.forEach((doc) => {
            loadedSections.push(doc.data() as SectionData);
          });

          if (loadedSections.length > 0) {
            // Merge with default to ensure all sections exist
            const merged = DEFAULT_SECTIONS.map(def =>
              loadedSections.find(s => s.id === def.id) || def
            );
            setSections(merged);
          }

          // Update activity
          await updateDoc(doc(db, 'users', user.uid), {
            lastActiveAt: new Date().toISOString()
          });
        } catch (e) {
          console.error("Error loading data", e);
        }
      }
      setLoading(false);
    };

    loadData();
  }, [user, isDemoMode]);

  const updateSection = async (sectionId: string, data: any) => {
    if (!user) return;

    const updatedSections = sections.map(s =>
      s.id === sectionId ? { ...s, data, lastUpdated: new Date().toISOString(), completionStatus: calculateCompletion(data) } : s
    );

    setSections(updatedSections);

    if (isDemoMode) {
      localStorage.setItem(`binder_${user.uid}`, JSON.stringify(updatedSections));
    } else if (db) {
      const sectionRef = doc(db, 'users', user.uid, 'sections', sectionId);
      await setDoc(sectionRef, {
        ...updatedSections.find(s => s.id === sectionId),
        uid: user.uid
      }, { merge: true });

      // Update activity
      await updateDoc(doc(db, 'users', user.uid), {
        lastActiveAt: new Date().toISOString()
      });
    }
  };

  return { sections, loading, updateSection };
}

function calculateCompletion(data: any): number {
  if (!data) return 0;
  const keys = Object.keys(data);
  if (keys.length === 0) return 0;
  const filled = keys.filter(k => {
    const val = data[k];
    return val && (Array.isArray(val) ? val.length > 0 : true);
  });
  return Math.round((filled.length / keys.length) * 100);
}
