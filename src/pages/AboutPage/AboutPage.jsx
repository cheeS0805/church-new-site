import React from 'react';
import AboutHeader from './components/AboutHeader';
import AboutHeroSection from './sections/AboutHeroSection';
import AboutMissionSection from './sections/AboutMissionSection';
import AboutValuesSection from './sections/AboutValuesSection';
import AboutStorySection from './sections/AboutStorySection';
import AboutBeliefsSection from './sections/AboutBeliefsSection';
import AboutVideoSection from './sections/AboutVideoSection';
import AboutCoreValuesSection from './sections/AboutCoreValuesSection';
import AboutPastorsSection from './sections/AboutPastorsSection';
import AboutJoinSection from './sections/AboutJoinSection';
import StatsFooter from './components/StatsFooter';
import './AboutPage.scss';

const AboutPage = () => {
    return (
        <div className="about-page">
            <AboutHeader />
            <AboutHeroSection />
            <AboutMissionSection />
            <AboutValuesSection />
            <AboutStorySection />
            <AboutBeliefsSection />
            <AboutVideoSection />
            <AboutCoreValuesSection />
            <AboutPastorsSection />
            <AboutJoinSection />
            <StatsFooter />
        </div>
    );
};

export default AboutPage;