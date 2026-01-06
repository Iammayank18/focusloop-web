
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Workflow from './components/Workflow';
import Features from './components/Features';
import Benefits from './components/Benefits';
import PrivacySection from './components/PrivacySection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import PrivacyPage from './components/PrivacyPage';

const App: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [view, setView] = useState<'home' | 'privacy'>('home');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Scroll to top when switching views
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [view]);

    return (
        <div className="min-h-screen flex flex-col">
            <Header scrolled={scrolled} setView={setView} isHome={view === 'home'} />
            <main className="flex-grow">
                {view === 'home' ? (
                    <>
                        <Hero />
                        <Workflow />
                        <Features />
                        <Benefits />
                        <PrivacySection />
                        <CTASection />
                    </>
                ) : (
                    <PrivacyPage setView={setView} />
                )}
            </main>
            <Footer setView={setView} />
        </div>
    );
};

export default App;
