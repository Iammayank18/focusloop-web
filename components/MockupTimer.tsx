
import React, { useState, useEffect } from 'react';

const MockupTimer: React.FC = () => {
    const [timeLeft, setTimeLeft] = useState(1500); // 25:00
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let interval: any = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const progress = ((1500 - timeLeft) / 1500) * 100;

    return (
        <div className="relative group w-[85%] aspect-square max-w-[450px]">
            <div className="absolute inset-0 bg-primary/10 rounded-[40px] transform rotate-3 transition-transform duration-500 group-hover:rotate-0"></div>
            <div className="absolute inset-0 bg-white shadow-2xl rounded-[40px] flex flex-col overflow-hidden border border-border-color transform -rotate-3 transition-transform duration-500 group-hover:rotate-0">
                <div className="h-14 bg-bg-secondary flex items-center px-6 gap-2 border-b border-border-color">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                
                <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-8">
                    <div className="relative w-48 h-48 flex items-center justify-center">
                        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                            <circle
                                cx="50%"
                                cy="50%"
                                r="85"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="transparent"
                                className="text-bg-secondary"
                            />
                            <circle
                                cx="50%"
                                cy="50%"
                                r="85"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="transparent"
                                strokeDasharray={534}
                                strokeDashoffset={534 - (534 * progress) / 100}
                                strokeLinecap="round"
                                className="text-primary transition-all duration-1000 ease-linear"
                            />
                        </svg>
                        <span className="text-4xl font-black text-text-primary tabular-nums">
                            {formatTime(timeLeft)}
                        </span>
                    </div>

                    <div className="flex gap-4 w-full">
                        <button 
                            onClick={() => setIsActive(!isActive)}
                            className={`flex-1 h-12 rounded-xl text-sm font-bold transition-all ${
                                isActive ? 'bg-bg-secondary text-text-primary' : 'bg-primary text-white shadow-lg shadow-primary/20'
                            }`}
                        >
                            {isActive ? 'Pause' : 'Start Focus'}
                        </button>
                        <button 
                            onClick={() => { setTimeLeft(1500); setIsActive(false); }}
                            className="w-12 h-12 rounded-xl bg-bg-secondary text-text-secondary flex items-center justify-center hover:text-red-500 transition-colors"
                        >
                            <span className="material-symbols-outlined">refresh</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1.5 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider rounded-full">Deep Work</span>
                        <span className="px-3 py-1.5 bg-bg-secondary text-text-secondary text-[10px] font-bold uppercase tracking-wider rounded-full">Session #1</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MockupTimer;
