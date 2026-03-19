import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Anchor, Check, Zap, Crown, ChevronRight, Shield, Clock, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';

const plans = [
    {
        id: 'free',
        name: 'Essential',
        price: '$0',
        period: 'forever',
        description: 'Get started and see if The Legacy Vault is right for you.',
        color: 'border-slate-200',
        headerBg: 'bg-slate-50',
        cta: 'Start Free',
        ctaStyle: 'bg-slate-900 hover:bg-slate-800 text-white',
        icon: Shield,
        iconColor: 'text-slate-600',
        features: [
            'Up to 5 vault sections',
            'Google Sign-In authentication',
            'Up to 25MB document storage',
            'PDF export',
            'Email support',
        ],
        missing: [
            'Conditional Release System',
            'Unlimited document storage',
            'Trusted contact management',
            'Wellness check automation',
            'Priority support',
        ],
    },
    {
        id: 'premium',
        name: 'Premium',
        price: '$299',
        period: 'per year',
        description: 'The full Legacy Vault experience — complete peace of mind.',
        color: 'border-[#1a2744] ring-2 ring-[#1a2744]/20',
        headerBg: 'bg-gradient-to-br from-[#1a2744] to-[#2d4a7a]',
        cta: 'Start Premium',
        ctaStyle: 'bg-amber-500 hover:bg-amber-400 text-[#1a2744] font-bold',
        icon: Clock,
        iconColor: 'text-amber-400',
        popular: true,
        features: [
            'All Essential features',
            'Unlimited vault sections',
            'Unlimited document storage',
            'Conditional Release System',
            'Wellness check automation',
            'Trusted contact management (up to 10)',
            'Priority email & chat support',
            'Apple Pay & Google Pay accepted',
        ],
        missing: [],
    },
    {
        id: 'platinum',
        name: 'Platinum',
        price: 'Custom',
        period: 'contact us',
        description: 'For high-net-worth families and estate planning professionals.',
        color: 'border-amber-300',
        headerBg: 'bg-gradient-to-br from-amber-600 to-amber-800',
        cta: 'Contact Us',
        ctaStyle: 'bg-[#1a2744] hover:bg-[#2d4a7a] text-white',
        icon: Crown,
        iconColor: 'text-amber-200',
        features: [
            'All Premium features',
            'Unlimited trusted contacts',
            'Dedicated concierge onboarding',
            'White-glove document review',
            'Legal network referrals',
            'Family member sub-accounts',
            'Custom branding for advisors',
            'API access',
        ],
        missing: [],
    },
];

const faqs = [
    {
        q: 'What happens if I miss a wellness check?',
        a: "You'll receive an email prompt. If you don't respond within your configured window (e.g., 3 days), your trusted contacts are notified. Only after a second escalation window does the vault unlock.",
    },
    {
        q: 'Is The Legacy Vault a legal document?',
        a: 'No. The Legacy Vault is an organizational and communication tool. It complements — but does not replace — a legally executed will, trust, or power of attorney. Consult an estate attorney for legal instruments.',
    },
    {
        q: 'Can I cancel my subscription?',
        a: 'Yes, at any time from Settings. Your data remains accessible until the end of your billing period. You can export your full vault as a PDF before cancelling.',
    },
    {
        q: 'Who can see my vault?',
        a: 'Only you — and trusted contacts you explicitly authorize, only when the conditions you set have been met. Heritage Anchor staff do not have access to your vault content.',
    },
];

export default function Pricing() {
    const navigate = useNavigate();
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const { user, profile, isPremium } = useAuth();

    const handleSelectPlan = (planId: string) => {
        if (!user) {
            navigate('/login');
            return;
        }

        if (planId === 'free') {
            navigate('/dashboard');
        } else if (planId === 'platinum') {
            window.location.href = `mailto:sales@heritageanchor.com?subject=Platinum%20Plan%20Inquiry%20(${user.email})`;
        } else {
            if (isPremium) {
                navigate('/dashboard');
            } else {
                navigate(`/checkout?plan=${planId}`);
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'Inter', sans-serif" }}>
            {/* Nav */}
            <nav className="bg-white border-b border-slate-200 px-6 py-4">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <Anchor className="w-6 h-6 text-amber-500" />
                        <div>
                            <p className="text-sm font-bold text-[#1a2744] leading-none">Heritage Anchor</p>
                            <p className="text-[10px] text-amber-500 tracking-widest">THE LEGACY VAULT</p>
                        </div>
                    </Link>
                    <Link to="/login">
                        <Button variant="outline" size="sm">Sign In</Button>
                    </Link>
                </div>
            </nav>

            {/* Header */}
            <div className="py-16 px-6 text-center">
                <h1 className="text-4xl font-bold text-slate-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Simple, Honest Pricing
                </h1>
                <p className="text-slate-500 max-w-xl mx-auto">
                    One subscription. One vault. Complete peace of mind for your family.
                    Start free — upgrade when you're ready.
                </p>
            </div>

            {/* Plans */}
            <div className="max-w-6xl mx-auto px-6 pb-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                    {plans.map((plan, i) => {
                        const Icon = plan.icon;
                        return (
                            <motion.div
                                key={plan.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className={`bg-white rounded-2xl border ${plan.color} shadow-sm overflow-hidden flex flex-col`}
                            >
                                {/* Plan Header */}
                                <div className={`${plan.headerBg} p-6 text-center relative`}>
                                    {plan.popular && (
                                        <div className="absolute top-3 right-3">
                                            <span className="bg-amber-400 text-[#1a2744] text-xs font-bold px-2 py-1 rounded-full">
                                                MOST POPULAR
                                            </span>
                                        </div>
                                    )}
                                    <Icon className={`w-8 h-8 mx-auto mb-3 ${plan.iconColor}`} />
                                    <h2 className={`text-xl font-bold mb-1 ${plan.popular ? 'text-white' : plan.id === 'platinum' ? 'text-white' : 'text-slate-900'}`}
                                        style={{ fontFamily: "'Playfair Display', serif" }}>
                                        {plan.name}
                                    </h2>
                                    <div className={`${plan.popular || plan.id === 'platinum' ? 'text-blue-100' : 'text-slate-500'} text-sm mb-3`}>
                                        {plan.description}
                                    </div>
                                    <div className="flex items-baseline justify-center gap-1">
                                        <span className={`text-4xl font-bold ${plan.popular ? 'text-white' : plan.id === 'platinum' ? 'text-white' : 'text-slate-900'}`}>
                                            {plan.price}
                                        </span>
                                        <span className={`text-sm ${plan.popular ? 'text-blue-200' : plan.id === 'platinum' ? 'text-amber-200' : 'text-slate-400'}`}>
                                            /{plan.period}
                                        </span>
                                    </div>
                                </div>

                                {/* Features */}
                                <div className="p-6 flex-1 space-y-3">
                                    {plan.features.map(f => (
                                        <div key={f} className="flex items-start gap-2 text-sm">
                                            <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-slate-700">{f}</span>
                                        </div>
                                    ))}
                                    {plan.missing.map(f => (
                                        <div key={f} className="flex items-start gap-2 text-sm opacity-40">
                                            <div className="w-4 h-4 flex-shrink-0 mt-0.5 border border-slate-300 rounded-sm" />
                                            <span className="text-slate-500 line-through">{f}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* CTA */}
                                <div className="p-6 pt-0">
                                    <Button
                                        className={`w-full ${plan.ctaStyle}`}
                                        onClick={() => handleSelectPlan(plan.id)}
                                        disabled={plan.id === profile?.subscriptionTier}
                                    >
                                        {plan.id === profile?.subscriptionTier ? 'Current Plan' : plan.cta}
                                        {plan.id !== profile?.subscriptionTier && <ChevronRight className="w-4 h-4 ml-1" />}
                                    </Button>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Trust signals */}
                <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    {[
                        { icon: Shield, label: 'AES-256 Encrypted' },
                        { icon: Zap, label: 'Cancel Anytime' },
                        { icon: Check, label: '14-Day Money Back' },
                        { icon: Anchor, label: 'US-Based Support' },
                    ].map(({ icon: Icon, label }) => (
                        <div key={label} className="flex flex-col items-center gap-2 text-sm text-slate-500">
                            <Icon className="w-5 h-5 text-[#1a2744]" />
                            {label}
                        </div>
                    ))}
                </div>
            </div>

            {/* FAQs */}
            <div className="bg-white border-t border-slate-200 py-16 px-6">
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-2xl font-bold text-slate-900 text-center mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-3">
                        {faqs.map((faq, i) => (
                            <div key={i} className="border border-slate-200 rounded-xl overflow-hidden">
                                <button
                                    className="w-full text-left px-5 py-4 flex items-center justify-between text-sm font-medium text-slate-900 hover:bg-slate-50"
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                >
                                    {faq.q}
                                    <HelpCircle className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                                </button>
                                {openFaq === i && (
                                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-[#0f1b36] text-blue-300 py-8 px-6 text-center text-sm">
                <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                    <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
                    <Link to="/terms" className="hover:text-white">Terms of Service</Link>
                    <a href="mailto:support@heritageanchor.com" className="hover:text-white">support@heritageanchor.com</a>
                </div>
                <p className="text-blue-400 text-xs mt-4">© 2026 Heritage Anchor Technologies, LLC. All rights reserved.</p>
            </footer>
        </div>
    );
}
