import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Anchor, Shield, Users, ArrowRight, Heart, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '@/lib/firebase';
import { doc, updateDoc } from 'firebase/firestore';

const steps = [
    {
        id: 'welcome',
        title: 'Welcome to Heritage Anchor',
        description: "Let's get your Legacy Vault set up. It only takes a few minutes to protect your family's future.",
        icon: Anchor,
        color: 'text-amber-500'
    },
    {
        id: 'profile',
        title: 'Complete Your Profile',
        description: 'Verify your details so your family knows exactly whose vault this is.',
        icon: Shield,
        color: 'text-emerald-500'
    },
    {
        id: 'sections',
        title: 'Start Your First Section',
        description: 'Most users start with "My Wishes" or "Medical" information.',
        icon: Heart,
        color: 'text-red-500'
    },
    {
        id: 'contacts',
        title: 'Invite Trusted Contacts',
        description: 'Designate the people who should have access in an emergency.',
        icon: Users,
        color: 'text-[#1a2744]'
    }
];

export default function Onboarding() {
    const [currentStep, setCurrentStep] = useState(0);
    const { user, profile } = useAuth();
    const navigate = useNavigate();

    const handleNext = async () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            // Complete onboarding
            if (user && db) {
                await updateDoc(doc(db, 'users', user.uid), {
                    onboardingComplete: true
                });
            }
            navigate('/dashboard');
        }
    };

    const step = steps[currentStep];
    const Icon = step.icon;

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <div className="max-w-2xl w-full">
                {/* Progress Bar */}
                <div className="flex gap-2 mb-12">
                    {steps.map((_, i) => (
                        <div
                            key={i}
                            className={`h-1.5 flex-1 rounded-full transition-colors ${i <= currentStep ? 'bg-amber-500' : 'bg-slate-200'}`}
                        />
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={step.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="bg-white rounded-3xl shadow-xl border border-slate-200 p-12 text-center"
                    >
                        <div className={`w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-8 ${step.color}`}>
                            <Icon className="w-10 h-10" />
                        </div>

                        <h1 className="text-3xl font-bold text-slate-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                            {step.title}
                        </h1>
                        <p className="text-slate-500 text-lg mb-10 leading-relaxed max-w-md mx-auto">
                            {step.description}
                        </p>

                        {step.id === 'profile' && (
                            <div className="max-w-sm mx-auto mb-10 text-left space-y-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-400 p-1 uppercase tracking-widest">Display Name</label>
                                    <input
                                        type="text"
                                        defaultValue={profile?.displayName || ''}
                                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-amber-500 focus:border-amber-500"
                                    />
                                </div>
                            </div>
                        )}

                        {step.id === 'sections' && (
                            <div className="grid grid-cols-2 gap-4 mb-10">
                                {['Medical', 'Financial', 'Wishes', 'Legal'].map(s => (
                                    <div key={s} className="p-4 border border-slate-100 rounded-xl bg-slate-50 flex items-center gap-3 text-slate-700 font-medium">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                        {s}
                                    </div>
                                ))}
                            </div>
                        )}

                        <Button
                            onClick={handleNext}
                            className="bg-[#1a2744] hover:bg-[#2d4a7a] text-white h-14 px-10 rounded-xl text-lg font-bold shadow-xl shadow-[#1a2744]/10"
                        >
                            {currentStep === steps.length - 1 ? 'Go to Dashboard' : 'Continue'}
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>

                        {currentStep < steps.length - 1 && (
                            <button
                                onClick={() => navigate('/dashboard')}
                                className="block mx-auto mt-6 text-slate-400 hover:text-slate-600 text-sm font-medium"
                            >
                                Skip for now
                            </button>
                        )}
                    </motion.div>
                </AnimatePresence>

                <p className="mt-8 text-center text-xs text-slate-400">
                    Heritage Anchor Technologies | The Legacy Vault
                </p>
            </div>
        </div>
    );
}
