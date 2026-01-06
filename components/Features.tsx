
import React from 'react';

const featureList = [
    {
        icon: 'check_circle',
        title: 'Smart Pomodoro Timer',
        desc: 'Auto-start breaks, notification sounds, and full customization of intervals.'
    },
    {
        icon: 'checklist',
        title: 'Task-Based Sessions',
        desc: 'Associate your time with specific tasks to see exactly where your day went.'
    },
    {
        icon: 'insights',
        title: 'Productivity Insights',
        desc: 'Local-only data analytics help you optimize your schedule without compromising privacy.'
    },
    {
        icon: 'block',
        title: 'Distraction Blocking',
        desc: 'Optionally dim or block specific websites while a focus session is active.'
    }
];

const Features: React.FC = () => {
    return (
        <section id="features" className="py-24 lg:py-32">
            <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="space-y-12">
                        <div className="space-y-4">
                            <h2 className="text-primary text-sm font-black tracking-widest uppercase">Features</h2>
                            <h3 className="text-3xl md:text-5xl font-black text-text-primary tracking-tight leading-[1.1]">Everything you need, nothing you don't.</h3>
                            <p className="text-lg text-text-secondary">A powerful suite of tools hidden behind a minimalist interface.</p>
                        </div>

                        <div className="space-y-8">
                            {featureList.map((item, idx) => (
                                <div key={idx} className="flex gap-5 group">
                                    <div className="mt-1 flex-shrink-0">
                                        <span className="material-symbols-outlined text-primary bg-primary/5 p-2 rounded-lg transition-colors group-hover:bg-primary group-hover:text-white">
                                            {item.icon}
                                        </span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-text-primary text-lg mb-1">{item.title}</h4>
                                        <p className="text-text-secondary leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="bg-bg-secondary rounded-[40px] p-12 lg:p-16 flex items-center justify-center overflow-hidden">
                            <div className="w-full max-w-[320px] bg-white rounded-2xl shadow-2xl border border-border-color overflow-hidden">
                                <div className="h-10 bg-primary flex items-center px-4 justify-between">
                                    <div className="flex gap-2">
                                        <div className="w-2.5 h-2.5 rounded-full bg-white/40"></div>
                                        <div className="w-2.5 h-2.5 rounded-full bg-white/40"></div>
                                    </div>
                                    <span className="text-[10px] font-black text-white/80 tracking-widest">FOCUSLOOP</span>
                                </div>
                                <div className="p-8 text-center space-y-6">
                                    <div>
                                        <p className="text-xs font-bold text-text-secondary mb-1">Current Task</p>
                                        <h4 className="text-sm font-black text-text-primary">Design System Update</h4>
                                    </div>
                                    <div className="text-4xl font-black text-text-primary font-mono tabular-nums">14:52</div>
                                    <div className="w-full h-1.5 bg-bg-secondary rounded-full overflow-hidden">
                                        <div className="w-[60%] h-full bg-primary rounded-full"></div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="flex-1 h-10 bg-bg-secondary rounded-lg text-xs font-bold hover:bg-border-color transition-colors">Pause</button>
                                        <button className="flex-1 h-10 bg-red-50 text-red-600 rounded-lg text-xs font-bold hover:bg-red-100 transition-colors">Stop</button>
                                    </div>
                                </div>
                                <div className="bg-bg-secondary p-5 border-t border-border-color">
                                    <div className="flex justify-between items-end mb-3">
                                        <div>
                                            <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Today</p>
                                            <p className="text-sm font-black text-text-primary">3h 45m</p>
                                        </div>
                                        <div className="flex gap-1 h-10 items-end">
                                            {[30, 60, 90, 50, 20].map((h, i) => (
                                                <div key={i} className="w-2 bg-primary/30 rounded-t-sm transition-all hover:bg-primary" style={{ height: `${h}%` }}></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="absolute bottom-10 right-10 bg-white p-4 rounded-xl shadow-xl border border-border-color flex items-center gap-3 animate-bounce">
                                <span className="material-symbols-outlined text-green-500 font-black">check_circle</span>
                                <span className="text-sm font-black text-text-primary">Session Complete</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
