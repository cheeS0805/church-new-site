import React from 'react';
import './JoinFooter.scss';
import FooterTopSection from './sections/FooterTopSection';
import FooterBottomSection from './sections/FooterBottomSection';

const JoinFooter = () => {
    return (
        <footer className="join-footer" role="contentinfo">
            <div className="join-footer__container">
                <FooterTopSection />
                <FooterBottomSection />
            </div>
        </footer>
    );
};

export default JoinFooter;