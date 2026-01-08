
import React from 'react';
import MockupTimer from './MockupTimer';
import { redirectToWebStore } from '@/utils/redirectUrl';

const Hero: React.FC = () => {
    return (
        <section className="relative overflow-hidden bg-bg-secondary/30 pt-10 pb-20 lg:pt-20 lg:pb-32">
            <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <div className="flex-1 text-center lg:text-left space-y-8 max-w-2xl">
                        <div className="space-y-4">
                            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-text-primary leading-[1.1] tracking-tight">
                                Track your time.<br />
                                <span className="text-primary">Protect your focus.</span>
                            </h1>
                            <p className="text-lg lg:text-xl text-text-secondary leading-relaxed max-w-[580px] mx-auto lg:mx-0">
                                The minimalist Pomodoro timer and work tracker designed for deep work. Enhance your productivity with distraction-free sessions directly in your browser.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                            <button onClick={redirectToWebStore} className="w-full sm:w-auto min-w-[240px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 bg-primary hover:bg-primary-dark transition-all transform hover:scale-[1.03] text-white text-lg font-bold shadow-xl shadow-primary/20">
                                Add to Chrome — Free
                            </button>
                            {/* <button className="w-full sm:w-auto min-w-[180px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 bg-white border border-border-color hover:bg-bg-secondary transition-colors text-text-primary text-lg font-bold">
                                See how it works
                            </button> */}
                        </div>

                        {/* <div className="flex items-center justify-center lg:justify-start gap-4 text-xs font-medium text-text-secondary uppercase tracking-widest">
                            <span>v2.0</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-border-color"></span>
                            <span>10k+ Users</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-border-color"></span>
                            <span>No Account Required</span>
                        </div> */}
                    </div>

                    <div className="flex-1 w-full max-w-lg lg:max-w-none relative">
                        <div className="relative z-10 w-full aspect-square flex items-center justify-center">
                            <div className="absolute inset-0 bg-gradient-to-tr from-green-100 to-emerald-50 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                            <MockupTimer />
                        </div>
                    </div>
                </div>
            </div>

            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        </section>
    );
};

export default Hero;
