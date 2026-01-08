
import { redirectToWebStore } from '@/utils/redirectUrl';
import React from 'react';

const CTASection: React.FC = () => {
    return (
        <section className="py-24 lg:py-32 bg-bg-secondary overflow-hidden relative">
            <div className="max-w-[800px] mx-auto px-6 text-center space-y-10 relative z-10">
                <div className="space-y-4">
                    <h2 className="text-4xl md:text-6xl font-black text-text-primary tracking-tight leading-tight">Ready to reclaim your focus?</h2>
                    <p className="text-xl text-text-secondary font-medium">Join 10,000+ users who are mastering their time with FocusLoop.</p>
                </div>

                <div className="flex flex-col items-center gap-4">
                    <button onClick={redirectToWebStore} className="group w-full sm:w-auto min-w-[320px] cursor-pointer items-center justify-center rounded-2xl h-16 px-10 bg-primary hover:bg-primary-dark transition-all transform hover:scale-[1.03] text-white text-xl font-bold shadow-2xl shadow-primary/40 flex gap-3">
                        <span>Add to Chrome</span>
                        <span className="opacity-50 font-normal">|</span>
                        <span className="text-emerald-400 group-hover:text-emerald-300 transition-colors">It's Free</span>
                    </button>
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Requires Chrome, Brave, or Edge</p>
                </div>
            </div>

            {/* Background elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
        </section>
    );
};

export default CTASection;
