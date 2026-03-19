import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Shield, Lock, CreditCard, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { getFunctions, httpsCallable } from 'firebase/functions';

const PLAN_DETAILS: Record<string, { name: string; price: string; features: string[] }> = {
    premium: {
        name: 'Premium',
        price: '$299',
        features: ['Unlimited document storage', 'Emergency access system', 'Conditional release', 'Priority support'],
    },
    platinum: {
        name: 'Platinum',
        price: 'Custom',
        features: ['Everything in Premium', 'Dedicated advisor', 'White-glove onboarding', 'Custom legal templates'],
    },
};

export default function Checkout() {
    const [searchParams] = useSearchParams();
    const plan = searchParams.get('plan') || 'premium';
    const navigate = useNavigate();
    const { user, isDemoMode } = useAuth();
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const planDetails = PLAN_DETAILS[plan] || PLAN_DETAILS.premium;

    const handlePayment = async () => {
        setError(null);

        // Demo mode — simulate success without hitting Stripe
        if (isDemoMode) {
            setIsProcessing(true);
            await new Promise(r => setTimeout(r, 1500));
            navigate('/dashboard?payment=success');
            return;
        }

        if (!user) {
            navigate('/login');
            return;
        }

        setIsProcessing(true);
        try {
            const functions = getFunctions();
            const createCheckoutSession = httpsCallable<
                { plan: string; appUrl: string },
                { url: string }
            >(functions, 'createCheckoutSession');

            const result = await createCheckoutSession({
                plan,
                appUrl: window.location.origin,
            });

            // Redirect to Stripe's hosted checkout page
            window.location.href = result.data.url;
        } catch (err: any) {
            console.error('Checkout error:', err);
            setError(err.message || 'Something went wrong. Please try again or contact support.');
            setIsProcessing(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 pb-12">
            {/* Header */}
            <div className="bg-[#1a2744] text-white py-12 px-6">
                <div className="max-w-4xl mx-auto">
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/pricing')}
                        className="text-white/60 hover:text-white hover:bg-white/10 mb-8"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Pricing
                    </Button>
                    <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                        Complete Your Upgrade
                    </h1>
                    <p className="text-blue-200">
                        Secure checkout for Heritage Anchor {planDetails.name}.
                    </p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6 -mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left: Payment CTA */}
                    <div className="lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
                        >
                            <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                                <CreditCard className="w-5 h-5 text-amber-500" />
                                <h2 className="font-bold text-slate-900">Secure Payment</h2>
                            </div>

                            <div className="p-8 space-y-6">
                                {/* Demo mode notice */}
                                {isDemoMode && (
                                    <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl text-sm text-amber-800 flex gap-3">
                                        <Lock className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                        <p><strong>Demo Mode:</strong> No real charge will be made. Click below to simulate a successful upgrade.</p>
                                    </div>
                                )}

                                {/* Stripe branding */}
                                {!isDemoMode && (
                                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600 flex gap-3 items-start">
                                        <Shield className="w-5 h-5 flex-shrink-0 text-emerald-500 mt-0.5" />
                                        <div>
                                            <p className="font-semibold text-slate-800 mb-1">Powered by Stripe</p>
                                            <p>You'll be redirected to Stripe's secure checkout page. Your card details are never stored on our servers.</p>
                                        </div>
                                    </div>
                                )}

                                {/* Error message */}
                                {error && (
                                    <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
                                        <strong>Error:</strong> {error}
                                    </div>
                                )}

                                <Button
                                    className="w-full h-14 bg-amber-500 hover:bg-amber-400 text-[#1a2744] font-bold text-lg rounded-xl shadow-lg shadow-amber-500/20"
                                    onClick={handlePayment}
                                    disabled={isProcessing}
                                >
                                    {isProcessing ? (
                                        <div className="flex items-center gap-2">
                                            <div className="w-5 h-5 border-2 border-[#1a2744]/30 border-t-[#1a2744] rounded-full animate-spin" />
                                            {isDemoMode ? 'Processing...' : 'Redirecting to Stripe...'}
                                        </div>
                                    ) : (
                                        isDemoMode
                                            ? `Simulate Payment — ${planDetails.price}`
                                            : `Pay ${planDetails.price}/year →`
                                    )}
                                </Button>
                            </div>
                        </motion.div>

                        <p className="mt-6 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                            <Shield className="w-3 h-3" />
                            256-bit SSL encrypted · Powered by Stripe · Cancel anytime
                        </p>
                    </div>

                    {/* Right: Order summary */}
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-8"
                        >
                            <h3 className="font-bold text-slate-900 mb-4">Order Summary</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Plan</span>
                                    <span className="font-bold text-slate-900">{planDetails.name}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Billing cycle</span>
                                    <span className="text-slate-900">Annual</span>
                                </div>
                                <div className="border-t border-slate-100 pt-4 flex justify-between items-baseline">
                                    <span className="font-bold text-slate-900">Total</span>
                                    <div className="text-right">
                                        <p className="text-3xl font-bold text-slate-900">{planDetails.price}</p>
                                        <p className="text-[10px] text-slate-400">USD per year</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 p-4 bg-slate-50 rounded-xl space-y-3">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Includes</p>
                                <ul className="space-y-2">
                                    {planDetails.features.map(item => (
                                        <li key={item} className="flex items-center gap-2 text-xs text-slate-600">
                                            <CheckCircle className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
