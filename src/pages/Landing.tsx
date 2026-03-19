import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { motion } from 'framer-motion';
import {
    Anchor, Shield, Heart, Clock, FileText, Users,
    ChevronRight, Star, CheckCircle, Lock, Download
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
    {
        icon: Shield,
        title: 'Bank-Level Security',
        description: 'AES-256 encryption at rest. TLS in transit. Your documents are safer than in a filing cabinet.',
        color: 'text-blue-600',
        bg: 'bg-blue-50',
    },
    {
        icon: Heart,
        title: 'Your Final Wishes',
        description: 'A private, sealed space to share your preferences, values, and words of love with family.',
        color: 'text-rose-600',
        bg: 'bg-rose-50',
    },
    {
        icon: Clock,
        title: 'Conditional Release',
        description: 'Set a check-in schedule. If you go silent, your trusted contacts are notified automatically.',
        color: 'text-amber-600',
        bg: 'bg-amber-50',
    },
    {
        icon: FileText,
        title: 'Complete Legacy Vault',
        description: 'Medical, financial, legal, household — every section your family needs, organized in one place.',
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
    },
    {
        icon: Users,
        title: 'Trusted Contact Network',
        description: 'Grant specific contacts specific access levels. You control who sees what and when.',
        color: 'text-purple-600',
        bg: 'bg-purple-50',
    },
    {
        icon: Download,
        title: 'Always Exportable',
        description: 'Export your full vault as a PDF at any time. Your data is always yours.',
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
    },
];

const testimonials = [
    {
        quote: "When my father passed unexpectedly, we found everything in his Legacy Vault within minutes. It changed everything.",
        name: "Margaret T.",
        role: "Daughter & Legacy Vault user",
    },
    {
        quote: "As an estate attorney, I recommend Heritage Anchor to every client. It fills the gap between a will and reality.",
        name: "James R.",
        role: "Estate Planning Attorney",
    },
    {
        quote: "The conditional release feature alone is worth $299. My family won't have to guess.",
        name: "Denise W.",
        role: "Premium subscriber",
    },
];

export default function Landing() {
    const { signInWithGoogle } = useAuth();
    const navigate = useNavigate();

    const handleGetStarted = async () => {
        await signInWithGoogle();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>
            {/* Nav */}
            <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-100">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Anchor className="w-6 h-6 text-amber-500" />
                        <div>
                            <p className="text-sm font-bold text-[#1a2744] leading-none">Heritage Anchor</p>
                            <p className="text-[10px] text-amber-500 tracking-widest font-medium">THE LEGACY VAULT</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link to="/pricing" className="text-sm text-slate-600 hover:text-slate-900 font-medium">Pricing</Link>
                        <Link to="/privacy" className="text-sm text-slate-500 hover:text-slate-700">Privacy</Link>
                        <Button
                            onClick={handleGetStarted}
                            className="bg-[#1a2744] hover:bg-[#2d4a7a] text-white text-sm"
                        >
                            Get Started <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#0f1b36] via-[#1a2744] to-[#2d4a7a] text-white py-28 px-6">
                <div className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
                />
                <div className="relative max-w-4xl mx-auto text-center space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/30 rounded-full px-4 py-2 mb-6">
                            <Star className="w-4 h-4 text-amber-400" />
                            <span className="text-amber-300 text-sm font-medium">Trusted by families across America</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-bold leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                            Everything Your Family<br />Needs. <span className="text-amber-400">When They Need It.</span>
                        </h1>
                        <p className="mt-6 text-lg text-blue-200 max-w-2xl mx-auto leading-relaxed">
                            The Legacy Vault is a secure digital home for your most important documents, wishes, and instructions —
                            organized, encrypted, and automatically released to the people you trust if you're ever unable to be there.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Button
                            size="lg"
                            onClick={handleGetStarted}
                            className="bg-amber-500 hover:bg-amber-400 text-[#1a2744] font-bold text-base px-8 shadow-xl"
                        >
                            Start Your Legacy Vault — Free
                            <ChevronRight className="w-5 h-5 ml-1" />
                        </Button>
                        <Link to="/pricing">
                            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 text-base px-8">
                                View Plans
                            </Button>
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex items-center justify-center gap-6 text-sm text-blue-300"
                    >
                        <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> No credit card required</span>
                        <span className="flex items-center gap-1.5"><Lock className="w-4 h-4 text-emerald-400" /> AES-256 encrypted</span>
                        <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-emerald-400" /> Cancel anytime</span>
                    </motion.div>
                </div>
            </section>

            {/* Features */}
            <section className="py-24 px-6 bg-slate-50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                            Everything in One Secure Place
                        </h2>
                        <p className="text-slate-500 mt-3 max-w-xl mx-auto">
                            Built for families who want to leave clarity, not confusion.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((f, i) => (
                            <motion.div
                                key={f.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-4`}>
                                    <f.icon className={`w-6 h-6 ${f.color}`} />
                                </div>
                                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Conditional Release Highlight */}
            <section className="py-24 px-6 bg-gradient-to-br from-[#1a2744] to-[#2d4a7a] text-white">
                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/30 rounded-full px-4 py-2 text-amber-300 text-sm font-medium">
                            <Clock className="w-4 h-4" /> Premium Feature
                        </div>
                        <h2 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                            The Conditional Release System
                        </h2>
                        <p className="text-blue-200 leading-relaxed">
                            Set a check-in schedule — daily, weekly, or monthly. If you don't respond to a wellness check,
                            we'll reach out to you. If you still don't respond, your trusted contacts are notified and your
                            vault is unlocked for them.
                        </p>
                        <ul className="space-y-3">
                            {['Automated wellness check-ins', 'Configurable inactivity thresholds', 'Escalating trusted contact alerts', 'Automatic document release'].map(item => (
                                <li key={item} className="flex items-center gap-3 text-sm text-blue-100">
                                    <CheckCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link to="/pricing">
                            <Button className="bg-amber-500 hover:bg-amber-400 text-[#1a2744] font-bold mt-2">
                                Unlock with Premium — $299/year
                            </Button>
                        </Link>
                    </div>
                    <div className="bg-white/10 backdrop-blur rounded-2xl p-8 border border-white/20">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 p-3 bg-white/10 rounded-lg">
                                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                                <span className="text-sm text-blue-100">✓ Weekly wellness check scheduled</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-white/10 rounded-lg">
                                <div className="w-2 h-2 bg-amber-400 rounded-full" />
                                <span className="text-sm text-blue-100">○ Email sent: "Are you okay?"</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-white/10 rounded-lg opacity-60">
                                <div className="w-2 h-2 bg-slate-400 rounded-full" />
                                <span className="text-sm text-blue-100">○ Trusted contacts notified (Day 3)</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-white/10 rounded-lg opacity-40">
                                <div className="w-2 h-2 bg-slate-400 rounded-full" />
                                <span className="text-sm text-blue-100">○ Vault access granted (Day 7)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 px-6 bg-white">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                            Families Who Planned Ahead
                        </h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {testimonials.map((t, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-slate-50 rounded-2xl p-6 border border-slate-200"
                            >
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                                </div>
                                <p className="text-slate-700 text-sm leading-relaxed italic mb-4">"{t.quote}"</p>
                                <div>
                                    <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
                                    <p className="text-xs text-slate-500">{t.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6 bg-amber-50 border-t border-amber-100">
                <div className="max-w-3xl mx-auto text-center space-y-6">
                    <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                        Start Protecting Your Family Today
                    </h2>
                    <p className="text-slate-600">
                        Free to start. No credit card required. Takes less than 10 minutes to set up your first section.
                    </p>
                    <Button
                        size="lg"
                        onClick={handleGetStarted}
                        className="bg-[#1a2744] hover:bg-[#2d4a7a] text-white font-bold px-10 shadow-lg"
                    >
                        Create Your Legacy Vault — Free <ChevronRight className="w-5 h-5 ml-1" />
                    </Button>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-[#0f1b36] text-blue-300 py-10 px-6">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <Anchor className="w-5 h-5 text-amber-400" />
                        <span className="text-white font-semibold">Heritage Anchor Technologies, LLC</span>
                    </div>
                    <div className="flex gap-6">
                        <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link>
                        <a href="mailto:support@heritageanchor.com" className="hover:text-white transition-colors">Contact</a>
                    </div>
                    <p className="text-blue-400 text-xs">© 2026 Heritage Anchor Technologies, LLC. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
