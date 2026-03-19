import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';

export default function TermsOfService() {
    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            <div className="max-w-3xl mx-auto">
                <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 mb-8">
                    <ArrowLeft className="w-4 h-4" /> Back to Home
                </Link>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-12 space-y-8">
                    <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
                        <FileText className="w-8 h-8 text-[#1a2744]" />
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                                Terms of Service
                            </h1>
                            <p className="text-sm text-slate-500">Heritage Anchor Technologies, LLC — Last updated: March 12, 2026</p>
                        </div>
                    </div>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">1. Acceptance of Terms</h2>
                        <p className="text-slate-600 leading-relaxed">
                            By creating an account or using The Legacy Vault, you agree to be bound by these Terms of Service and
                            our Privacy Policy. If you do not agree, do not use the service.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">2. Description of Service</h2>
                        <p className="text-slate-600 leading-relaxed">
                            The Legacy Vault is a digital platform that enables users to securely store, organize, and conditionally
                            share estate documents, final wishes, and family records. Features include document storage, trusted
                            contact management, conditional release automation (Premium/Platinum), and wellness check monitoring.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">3. Subscription Plans &amp; Billing</h2>
                        <ul className="list-disc list-inside text-slate-600 space-y-2 leading-relaxed">
                            <li><strong>Free Plan:</strong> Basic vault access with limited storage and features.</li>
                            <li><strong>Premium Plan ($299/year):</strong> Full vault access, Conditional Release System, unlimited document storage, and priority support.</li>
                            <li><strong>Platinum Plan:</strong> All Premium features plus dedicated concierge onboarding and advanced estate planning tools.</li>
                        </ul>
                        <p className="text-slate-600 leading-relaxed">
                            Subscriptions auto-renew annually unless cancelled at least 24 hours before the renewal date. You may
                            cancel at any time via Settings. Refunds are available within 14 days of initial purchase for first-time
                            subscribers; subsequent renewals are non-refundable.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">4. Conditional Release System — Important Notice</h2>
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-amber-800 text-sm leading-relaxed">
                            <strong>Legal Disclaimer:</strong> The Conditional Release System is an <em>automation tool</em> designed
                            to assist in distributing pre-designated information to trusted contacts. It is <strong>not a legal
                                substitute</strong> for a will, trust, power of attorney, or any other legal instrument. Heritage Anchor
                            Technologies is not a law firm and does not provide legal advice. You should consult a licensed estate
                            planning attorney before relying on this feature for legally binding decisions.
                        </div>
                        <p className="text-slate-600 leading-relaxed">
                            Heritage Anchor Technologies is not liable for: (a) failures in document release due to connectivity or
                            force majeure events; (b) incorrect contact information provided by the user; (c) disputes among trusted
                            contacts regarding released documents.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">5. User Responsibilities</h2>
                        <ul className="list-disc list-inside text-slate-600 space-y-2 leading-relaxed">
                            <li>You are responsible for the accuracy and legality of information stored in your vault.</li>
                            <li>You must maintain the confidentiality of your account credentials.</li>
                            <li>You may not use the service for unlawful purposes or to store content that violates third-party rights.</li>
                            <li>You are responsible for keeping trusted contact information current and valid.</li>
                        </ul>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">6. Intellectual Property</h2>
                        <p className="text-slate-600 leading-relaxed">
                            The Legacy Vault platform, including its design, code, and content, is owned by Heritage Anchor
                            Technologies, LLC. You retain ownership of all content you upload. By uploading content, you grant us
                            a limited license to store and process it solely to provide the service.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">7. Limitation of Liability</h2>
                        <p className="text-slate-600 leading-relaxed">
                            To the maximum extent permitted by law, Heritage Anchor Technologies' total liability to you for any
                            claims arising from these Terms or the service shall not exceed the fees you paid in the 12 months
                            preceding the claim. We are not liable for indirect, incidental, consequential, or punitive damages.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">8. Termination</h2>
                        <p className="text-slate-600 leading-relaxed">
                            We reserve the right to suspend or terminate accounts for violations of these Terms. You may close your
                            account at any time via Settings. Upon termination, your data will be deleted per our Privacy Policy.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">9. Governing Law</h2>
                        <p className="text-slate-600 leading-relaxed">
                            These Terms are governed by the laws of the State of [YOUR STATE], without regard to conflict of law
                            principles. Disputes shall be resolved through binding arbitration under the AAA Commercial Arbitration
                            Rules.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-lg font-semibold text-slate-900">10. Contact</h2>
                        <p className="text-slate-600">
                            Heritage Anchor Technologies, LLC<br />
                            Email: <a href="mailto:legal@heritageanchor.com" className="text-[#1a2744] underline">legal@heritageanchor.com</a>
                        </p>
                    </section>

                    <div className="pt-4 border-t border-slate-100 text-sm text-slate-400">
                        <Link to="/privacy" className="hover:text-slate-600">Privacy Policy</Link>
                        {' · '}
                        <Link to="/" className="hover:text-slate-600">Back to Home</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
