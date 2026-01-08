
import React from 'react';

const benefits = [
    {
        icon: 'bolt',
        title: 'Fast & Light',
        desc: "Uses less than 10MB of memory. Doesn't slow down your browser."
    },
    {
        icon: 'lock',
        title: 'Private',
        desc: 'Your data is stored locally in your browser. No cloud tracking.'
    },
    {
        icon: 'do_not_disturb_on',
        title: 'No Ads',
        desc: 'A completely clean interface with zero advertisements or upsells.'
    },
    // {
    //     icon: 'code',
    //     title: 'Open Source',
    //     desc: 'Audit the code yourself on GitHub. Built for transparency.'
    // }
];

const Benefits: React.FC = () => {
    return (
        <section id="benefits" className="py-24 bg-primary/5">
            <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
                <h2 className="text-2xl md:text-3xl font-black text-center mb-16 text-text-primary tracking-tight">Why professionals choose FocusLoop</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {benefits.map((benefit, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl border border-border-color shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                                <span className="material-symbols-outlined text-2xl">{benefit.icon}</span>
                            </div>
                            <h3 className="text-lg font-bold text-text-primary mb-2">{benefit.title}</h3>
                            <p className="text-sm text-text-secondary leading-relaxed">{benefit.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Benefits;
