
import React from 'react';
import Hero from './Hero';
import Workflow from './Workflow';
import Features from './Features';
import Benefits from './Benefits';
import PrivacySection from './PrivacySection';
import CTASection from './CTASection';

const HomePage: React.FC = () => {
    return (
        <>
            <Hero />
            <Workflow />
            <Features />
            <Benefits />
            <PrivacySection />
            <CTASection />
        </>
    );
};

export default HomePage;
