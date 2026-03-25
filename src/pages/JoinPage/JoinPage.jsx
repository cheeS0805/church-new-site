import React from 'react';
import Header from '../../components/Header';
import JoinNavSection from './sections/JoinNavSection';
import JoinHeroSection from './sections/JoinHeroSection';
import JoinExpectSection from './sections/JoinExpectSection';
import JoinCatouselSection from './sections/JoinCarouselSection';
import JoinLocationSection from './sections/JoinLocationSection';
import JoinPastorsCarouselSection from './sections/JoinPastorsCarouselSection';
import FAQSection from '../../sections/FAQSection';
import JoinFooter from './components/JoinFooter'; 

import './JoinPage.scss';

const JoinPage = () => {
    return (
        <div className="join-page">
            <Header />
            <JoinNavSection />
            <JoinHeroSection />
            <JoinExpectSection />
            <JoinCatouselSection />
            <JoinLocationSection />
            <JoinPastorsCarouselSection />
            <FAQSection />
            <JoinFooter />
        </div>
    );
};

export default JoinPage;