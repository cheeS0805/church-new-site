import React from 'react';

import Header from '../../components/Header';
import HeroSection from '../../sections/HeroSection';
import InfoSection from '../../sections/InfoSection';
import FeaturesSection from '../../sections/FeaturesSection';
import BeliefsSection from '../../sections/BeliefsSection';
import PhotoSection from '../../sections/PhotoSection';
import SermonSection from '../../sections/SermonSection';
import PastorsSection from '../../sections/PastorsSection';
import VerseSection from '../../sections/VerseSection';
import SupportSection from '../../sections/SupportSection';
import FAQSection from '../../sections/FAQSection';
import Footer from '../../components/Footer';

import './HomePage.scss';

const HomePage = () => {
    return (
        <>
            <Header />
            <HeroSection />
            <InfoSection />
            <FeaturesSection />
            <BeliefsSection />
            <PhotoSection />
            <SermonSection />
            <PastorsSection />
            <VerseSection />
            <SupportSection />
            <FAQSection />
            <Footer />
        </>
    );
};

export default HomePage;