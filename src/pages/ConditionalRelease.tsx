import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Shield, Clock, Users, ArrowRight, Lock, Bell } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { db } from '@/lib/firebase';
import { doc, updateDoc } from 'firebase/firestore';

export default function ConditionalRelease() {
    const { user, profile, isPremium } = useAuth();
    const [isEnabled, setIsEnabled] = useState(profile?.conditionalReleaseEnabled || false);
    const [threshold, setThreshold] = useState(profile?.wellnessCheckThreshold || 30);
    const [isSaving, setIsSaving] = useState(false);

    const handleToggle = async () => {
        if (!isPremium) return;
        const newState = !isEnabled;
        setIsEnabled(newState);

        if (user && db) {
            await updateDoc(doc(db, 'users', user.uid), {
                conditionalReleaseEnabled: newState
            });
        }
    };

    const handleSaveThreshold = async (val: number) => {
        if (!isPremium) return;
        setThreshold(val);
        if (user && db) {
            await updateDoc(doc(db, 'users', user.uid), {
                wellnessCheckThreshold: val
            });
        }
    };

    if (!isPremium) {
        return (
            <div className="max-w-4xl mx-auto p-8">
                <div className="bg-[#1a2744] rounded-3xl overflow-hidden relative shadow-2xl">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Shield className="w-64 h-64 text-white" />
                    </div>

                    <div className="relative p-12 text-center">
                        <div className="w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-amber-500/20">
                            <Lock className="w-10 h-10 text-[#1a2744]" />
                        </div>

                        <h1 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                            The Release System
                        </h1>
                        <p className="text-blue-200 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                            Your Legacy Vault is a private sanctuary. The Release System ensures that your family receives
                            access to your documents and wishes only when you are no longer able to share them yourself.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                            {[
                                { icon: Clock, title: 'Inactivity Detection', text: 'Monitors your activity across the platform.' },
                                { icon: Bell, title: 'Wellness Checks', text: 'Automated check-ins before any data is released.' },
                                { icon: Users, title: 'Trusted Contacts', text: 'Securely notifies your designated family members.' }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm"
                                >
                                    <item.icon className="w-8 h-8 text-amber-500 mx-auto mb-3" />
                                    <h3 className="font-bold text-white mb-2">{item.title}</h3>
                                    <p className="text-blue-200 text-xs">{item.text}</p>
                                </motion.div>
                            ))}
                        </div>

                        <Link to="/pricing">
                            <Button className="bg-amber-500 hover:bg-amber-400 text-[#1a2744] font-bold h-14 px-10 rounded-xl text-lg shadow-xl shadow-amber-500/20">
                                Upgrade to Premium <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Conditional Release
                </h1>
                <p className="text-slate-500">Configure how and when your vault is shared with your trusted contacts.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    {/* Main Toggle */}
                    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg">System Status</h3>
                            <p className="text-sm text-slate-500">Enable or disable the entire release mechanism.</p>
                        </div>
                        <button
                            onClick={handleToggle}
                            className={`w-14 h-8 rounded-full transition-colors relative ${isEnabled ? 'bg-emerald-500' : 'bg-slate-200'}`}
                        >
                            <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${isEnabled ? 'translate-x-6' : ''}`} />
                        </button>
                    </div>

                    {/* Settings */}
                    <div className={`bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-8 transition-opacity ${!isEnabled ? 'opacity-50 pointer-events-none' : ''}`}>
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <Clock className="w-5 h-5 text-amber-500" />
                                <h3 className="font-bold text-slate-900">Inactivity Period</h3>
                            </div>
                            <p className="text-sm text-slate-500 mb-6">
                                If you don't log in for this many days, we will begin the wellness check process.
                            </p>
                            <div className="flex gap-4">
                                {[14, 30, 60, 90].map(days => (
                                    <button
                                        key={days}
                                        onClick={() => handleSaveThreshold(days)}
                                        className={`flex-1 p-4 rounded-xl border-2 transition-all ${threshold === days ? 'border-amber-500 bg-amber-50 text-amber-900' : 'border-slate-100 hover:border-slate-200 text-slate-600'}`}
                                    >
                                        <span className="block text-xl font-bold">{days}</span>
                                        <span className="text-xs font-medium uppercase tracking-wider">Days</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="pt-8 border-t border-slate-100">
                            <div className="flex items-center gap-2 mb-4">
                                <Bell className="w-5 h-5 text-amber-500" />
                                <h3 className="font-bold text-slate-900">Wellness Checks</h3>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-2xl text-sm leading-relaxed text-slate-600">
                                <p className="mb-4">
                                    Before anything is shared, we will send three wellness checks via email:
                                </p>
                                <ul className="space-y-3">
                                    <li className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                        <span>Check 1: Immediately upon threshold being met.</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-amber-500" />
                                        <span>Check 2: 72 hours after first check.</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-red-500" />
                                        <span>Final Check: 48 hours before vault release.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 sticky top-8">
                        <h3 className="font-bold text-[#1a2744] mb-4">Current Timeline</h3>
                        <div className="space-y-6">
                            <div className="flex gap-4 items-start">
                                <div className="w-6 h-6 bg-[#1a2744] text-white text-[10px] flex items-center justify-center rounded-full flex-shrink-0 mt-1">1</div>
                                <div>
                                    <p className="text-xs font-bold text-slate-900">Activity Monitoring</p>
                                    <p className="text-[10px] text-slate-500">Currently active and tracking.</p>
                                </div>
                            </div>
                            <div className="w-px h-8 bg-amber-200 ml-3" />
                            <div className="flex gap-4 items-start opacity-50">
                                <div className="w-6 h-6 bg-amber-200 text-amber-700 text-[10px] flex items-center justify-center rounded-full flex-shrink-0 mt-1">2</div>
                                <div>
                                    <p className="text-xs font-bold text-slate-900">Wait {threshold} Days</p>
                                    <p className="text-[10px] text-slate-500">Period of inactivity required.</p>
                                </div>
                            </div>
                            <div className="w-px h-8 bg-amber-200 ml-3" />
                            <div className="flex gap-4 items-start opacity-50">
                                <div className="w-6 h-6 bg-amber-200 text-amber-700 text-[10px] flex items-center justify-center rounded-full flex-shrink-0 mt-1">3</div>
                                <div>
                                    <p className="text-xs font-bold text-slate-900">Wellness Checks</p>
                                    <p className="text-[10px] text-slate-500">Email notifications sent.</p>
                                </div>
                            </div>
                            <div className="w-px h-8 bg-amber-200 ml-3" />
                            <div className="flex gap-4 items-start opacity-50">
                                <div className="w-6 h-6 bg-amber-200 text-amber-700 text-[10px] flex items-center justify-center rounded-full flex-shrink-0 mt-1">4</div>
                                <div>
                                    <p className="text-xs font-bold text-slate-900">Vault Released</p>
                                    <p className="text-[10px] text-slate-500">Trusted contacts receive access.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
