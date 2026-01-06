
import React from 'react';

interface PrivacyPageProps {
    setView: (view: 'home' | 'privacy') => void;
}

const PrivacyPage: React.FC<PrivacyPageProps> = ({ setView }) => {
    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-[800px] mx-auto px-6 py-20 lg:py-32">
                <button
                    onClick={() => setView('home')}
                    className="flex items-center gap-2 text-primary font-bold text-sm mb-12 hover:translate-x-[-4px] transition-transform cursor-pointer"
                >
                    <span className="material-symbols-outlined">arrow_back</span>
                    Back to Home
                </button>

                <h1 className="text-4xl md:text-5xl font-black text-text-primary mb-8 tracking-tight">Privacy Policy</h1>
                <p className="text-text-secondary mb-12 text-lg">Last Updated: October 2023</p>

                <div className="space-y-12 prose prose-green">
                    <section>
                        <h2 className="text-2xl font-black text-text-primary mb-4 uppercase tracking-wider text-sm">1. Our Commitment</h2>
                        <p className="text-text-secondary leading-relaxed">
                            FocusLoop was built with a privacy-first mindset. We believe your productivity data belongs to you and nobody else. Our extension is designed to function entirely within your local browser environment.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black text-text-primary mb-4 uppercase tracking-wider text-sm">2. Data Collection</h2>
                        <p className="text-text-secondary leading-relaxed mb-4">
                            <strong>Local Storage:</strong> All session data, task names, and productivity metrics are stored using your browser's local storage (Chrome Storage API). This data never leaves your device.
                        </p>
                        <p className="text-text-secondary leading-relaxed">
                            <strong>No Tracking:</strong> We do not use third-party analytics, tracking pixels, or cookies to monitor your behavior outside of the FocusLoop interface.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black text-text-primary mb-4 uppercase tracking-wider text-sm">3. Permissions</h2>
                        <p className="text-text-secondary leading-relaxed mb-4">
                            FocusLoop requests minimal permissions to function:
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-text-secondary">
                            <li><strong>Storage:</strong> To save your settings and timer history locally.</li>
                            <li><strong>Notifications:</strong> To alert you when a focus session or break ends.</li>
                            <li><strong>Alarms:</strong> To run the timer accurately in the background.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black text-text-primary mb-4 uppercase tracking-wider text-sm">4. Third Parties</h2>
                        <p className="text-text-secondary leading-relaxed">
                            We do not sell, trade, or otherwise transfer your information to outside parties. Since we do not collect your information on our servers, there is simply no data to share.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black text-text-primary mb-4 uppercase tracking-wider text-sm">5. Changes to this Policy</h2>
                        <p className="text-text-secondary leading-relaxed">
                            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
                        </p>
                    </section>

                    <section className="pt-12 border-t border-border-color">
                        <h2 className="text-2xl font-black text-text-primary mb-4 uppercase tracking-wider text-sm">Contact Us</h2>
                        <p className="text-text-secondary leading-relaxed">
                            If you have any questions about this Privacy Policy, please contact us at:
                            <br />
                            <a href="mailto:abhinavthakur958@gmail.com" className="text-primary font-bold hover:underline">abhinavthakur958@gmail.com</a>
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPage;
