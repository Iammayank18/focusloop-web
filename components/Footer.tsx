
import React from 'react';

interface FooterProps {
    setView: (view: 'home' | 'privacy') => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-border-color py-16">
            <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
                <div className="space-y-4">
                    <div
                        onClick={() => setView('home')}
                        className="flex items-center gap-2 cursor-pointer"
                    >
                        <span className="material-symbols-outlined text-primary text-3xl">timelapse</span>
                        <h2 className="text-xl font-black leading-tight tracking-[-0.015em] text-text-primary">FocusLoop</h2>
                    </div>
                    <p className="text-sm text-text-secondary font-medium max-w-xs">The minimalist deep work companion for modern professionals.</p>
                </div>

                <div className="flex flex-wrap gap-x-12 gap-y-6 text-sm font-bold text-text-secondary uppercase tracking-wider">
                    <button
                        onClick={() => setView('privacy')}
                        className="hover:text-primary transition-colors cursor-pointer"
                    >
                        Privacy
                    </button>
                    <a href="mailto:abhinavthakur958@gmail.com" className="hover:text-primary transition-colors">Contact</a>
                    <a href="https://github.com/abhinavthakur958" className="hover:text-primary transition-colors">Github</a>
                </div>
            </div>

            <div className="max-w-[1200px] mx-auto px-6 lg:px-10 mt-16 pt-8 border-t border-border-color flex flex-col sm:flex-row justify-center items-center gap-4">
                <p className="text-xs font-bold text-text-secondary uppercase tracking-[0.2em]">
                    &copy; {currentYear} FocusLoop. All rights reserved.
                </p>
                {/* <div className="flex items-center gap-4">
                    <div className="flex -space-x-2">
                        {[1, 2, 3, 4].map((i) => (
                            <img key={i} src={`https://picsum.photos/seed/${i + 50}/32/32`} className="w-8 h-8 rounded-full border-2 border-white shadow-sm" alt="User" />
                        ))}
                    </div>
                    <span className="text-xs font-bold text-text-primary">Trusted by teams everywhere</span>
                </div> */}
            </div>
        </footer>
    );
};

export default Footer;
