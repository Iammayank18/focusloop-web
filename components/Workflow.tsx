
import React from 'react';

const steps = [
    {
        icon: 'play_circle',
        title: '1. Start Session',
        description: 'Launch the extension, tag your task, and hit play. The clean interface gets you into flow instantly.'
    },
    {
        icon: 'timer',
        title: '2. Work in Pomodoro',
        description: 'Work in focused bursts (default 25m) followed by short breaks. Customize timer lengths to fit your style.'
    },
    {
        icon: 'bar_chart',
        title: '3. Review Progress',
        description: 'Visualize your productivity patterns with daily and weekly charts to understand when you work best.'
    }
];

const Workflow: React.FC = () => {
    return (
        <section id="workflow" className="py-24 border-y border-border-color">
            <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
                <div className="text-center space-y-4 mb-16">
                    <h2 className="text-primary text-sm font-black tracking-widest uppercase">Workflow</h2>
                    <h3 className="text-3xl md:text-5xl font-black text-text-primary tracking-tight">Simple steps to deep work</h3>
                    <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                        FocusLoop stays out of your way so you can focus on what matters most.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((step, idx) => (
                        <div key={idx} className="group p-8 rounded-3xl bg-bg-secondary hover:bg-white border border-transparent hover:border-border-color transition-all duration-300">
                            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 transition-colors group-hover:bg-primary group-hover:text-white">
                                <span className="material-symbols-outlined text-3xl">{step.icon}</span>
                            </div>
                            <h4 className="text-xl font-bold text-text-primary mb-3">{step.title}</h4>
                            <p className="text-text-secondary leading-relaxed">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Workflow;
