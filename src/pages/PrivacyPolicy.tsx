import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            <div className="max-w-3xl mx-auto">
                <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 mb-8">
                    <ArrowLeft className="w-4 h-4" /> Back to Home
                </Link>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-12 space-y-8">
                    {/* Header */}
                    <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
                        <Shield className="w-8 h-8 text-[#1a2744]" />
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                                Privacy Policy
                            </h1>
                            <p className="text-sm text-slate-500">Heritage Anchor Technologies, LLC — Last updated: March 12, 2026</p>
                        </div>
                    </div>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">1. Who We Are</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Heritage Anchor Technologies, LLC ("Heritage Anchor," "we," "us," or "our") operates The Legacy Vault, a
                            secure digital platform for organizing and preserving your estate documents, final wishes, and family
                            records. Our principal place of business is in the United States.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">2. Information We Collect</h2>
                        <ul className="list-disc list-inside text-slate-600 space-y-2 leading-relaxed">
                            <li><strong>Account Information:</strong> name, email address, profile photo (via Google Sign-In).</li>
                            <li><strong>Vault Content:</strong> documents, biographical information, final wishes, trusted contact details you voluntarily enter.</li>
                            <li><strong>Payment Information:</strong> processed securely by Stripe. We do not store full card numbers on our servers.</li>
                            <li><strong>Usage Data:</strong> page views, feature interactions (via Firebase Analytics), and error logs (via Sentry) to improve service reliability.</li>
                            <li><strong>Device Data:</strong> IP address, browser type, operating system for security and fraud prevention.</li>
                        </ul>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">3. How We Use Your Information</h2>
                        <ul className="list-disc list-inside text-slate-600 space-y-2 leading-relaxed">
                            <li>To provide, operate, and maintain The Legacy Vault.</li>
                            <li>To process subscription payments and send billing receipts.</li>
                            <li>To send wellness check notifications and conditional release alerts (Premium/Platinum subscribers).</li>
                            <li>To communicate service updates, security notices, and support responses.</li>
                            <li>To improve performance, diagnose bugs, and prevent fraud.</li>
                        </ul>
                        <p className="text-slate-600">We do <strong>not</strong> sell, rent, or trade your personal information to third parties for marketing purposes.</p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">4. Data Security &amp; Encryption</h2>
                        <p className="text-slate-600 leading-relaxed">
                            All data is encrypted in transit via TLS 1.2+ and encrypted at rest by Google Cloud (Firebase). We apply
                            per-user access controls via Firebase Security Rules so that only you and explicitly authorized trusted
                            contacts can access your vault data.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            <strong>HIPAA Notice:</strong> The Legacy Vault may be used to store health-related information. While we
                            employ industry-standard security controls, Heritage Anchor Technologies does not currently hold a
                            HIPAA Business Associate Agreement with Google Cloud. If you require formal HIPAA-compliant storage,
                            please consult legal counsel before storing protected health information (PHI) in the platform.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">5. Data Retention &amp; Deletion</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Your data is retained as long as your account is active. You may delete your account and all associated
                            data at any time from <strong>Settings → Delete Account</strong>. Upon deletion, your data is permanently
                            removed from our active databases within 30 days and from backups within 90 days.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">6. Third-Party Services</h2>
                        <p className="text-slate-600">We rely on the following third-party providers:</p>
                        <ul className="list-disc list-inside text-slate-600 space-y-1">
                            <li><strong>Google Firebase</strong> — Authentication, Database, Storage, Hosting</li>
                            <li><strong>Stripe</strong> — Payment processing</li>
                            <li><strong>SendGrid</strong> — Transactional email delivery</li>
                            <li><strong>Sentry</strong> — Error monitoring</li>
                        </ul>
                        <p className="text-slate-600 text-sm mt-2">Each provider's privacy policy governs their handling of your data.</p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">7. Your Rights</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Depending on your jurisdiction, you may have the right to access, correct, export, or delete your personal
                            data. To exercise these rights, contact us at <a href="mailto:privacy@heritageanchor.com" className="text-[#1a2744] underline">privacy@heritageanchor.com</a>.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">8. Cookies</h2>
                        <p className="text-slate-600 leading-relaxed">
                            We use essential session cookies for authentication and optional analytics cookies. You may disable
                            non-essential cookies in your browser settings without affecting core functionality.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">9. Changes to This Policy</h2>
                        <p className="text-slate-600 leading-relaxed">
                            We may update this policy periodically. Significant changes will be communicated via email or in-app
                            notice at least 14 days before taking effect.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">10. Contact Us</h2>
                        <p className="text-slate-600">
                            Heritage Anchor Technologies, LLC<br />
                            Email: <a href="mailto:privacy@heritageanchor.com" className="text-[#1a2744] underline">privacy@heritageanchor.com</a>
                        </p>
                    </section>

                    <div className="pt-4 border-t border-slate-100 text-sm text-slate-400">
                        <Link to="/terms" className="hover:text-slate-600">Terms of Service</Link>
                        {' · '}
                        <Link to="/" className="hover:text-slate-600">Back to Home</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
