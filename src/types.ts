export type SectionType = 'medical' | 'financial' | 'household' | 'kids' | 'pets' | 'legal' | 'digital' | 'wishes';

export interface BaseSection {
  id: string;
  type: SectionType;
  title: string;
  lastUpdated: string;
  completionStatus: number;
  data?: any;
}

export interface MedicalSection extends BaseSection {
  type: 'medical';
  data: {
    primaryCare?: { name: string; phone: string; address: string };
    allergies?: string[];
    medications?: { name: string; dosage: string; frequency: string }[];
    insurance?: { provider: string; policyNumber: string; groupNumber: string };
  };
}

export interface FinancialSection extends BaseSection {
  type: 'financial';
  data: {
    banks?: { name: string; accountType: string; last4: string }[];
    insurancePolicies?: { type: string; provider: string; policyNumber: string }[];
  };
}

export interface HouseholdSection extends BaseSection {
  type: 'household';
  data: {
    address?: string;
    wifi?: { ssid: string; password: string };
    utilities?: { provider: string; account: string; contact: string }[];
  };
}

export interface MyWishesSection extends BaseSection {
  type: 'wishes';
  data: {
    burialPreference?: 'burial' | 'cremation' | 'other';
    funeralHome?: { name: string; phone: string; address: string };
    servicePreferences?: {
      religious: boolean;
      songs: string[];
      readings: string[];
    };
    personalLetter?: string;
  };
}

export type SectionData = MedicalSection | FinancialSection | HouseholdSection | MyWishesSection | BaseSection;

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  subscriptionTier: 'free' | 'premium' | 'platinum';
  subscriptionExpiry?: string;
  lastActiveAt?: string;
  conditionalReleaseEnabled?: boolean;
  wellnessCheckThreshold?: number; // in days
  lastWellnessCheckSentAt?: string;
}
