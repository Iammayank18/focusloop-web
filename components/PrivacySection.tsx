
import React from 'react';

const PrivacySection: React.FC = () => {
    return (
        <section className="py-20 border-b border-border-color">
            <div className="max-w-[1200px] mx-auto px-6 lg:px-10 text-center">
                <h2 className="text-lg font-black text-text-primary mb-12 uppercase tracking-[0.2em]">Privacy First Philosophy</h2>
                <div className="flex flex-wrap justify-center gap-10 md:gap-20">
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-bg-secondary flex items-center justify-center text-text-secondary">
                            <span className="material-symbols-outlined">cloud_off</span>
                        </div>
                        <span className="text-sm font-bold text-text-primary">Local Storage Only</span>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-bg-secondary flex items-center justify-center text-text-secondary">
                            <span className="material-symbols-outlined">verified_user</span>
                        </div>
                        <span className="text-sm font-bold text-text-primary">No Data Selling</span>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-bg-secondary flex items-center justify-center text-text-secondary">
                            <span className="material-symbols-outlined">visibility</span>
                        </div>
                        <span className="text-sm font-bold text-text-primary">Transparent Permissions</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PrivacySection;
