import React from 'react';
import './JoinHeroSection.scss';

import joinPhoto1 from '../../../../assets/images/join/join-hero.jpg';
import joinPhoto2 from '../../../../assets/images/join/join-second.webp';

const JoinHeroSection = () => {
    return (
        <section className="join-hero">
            <div className="join-hero__container">
                <div className="join-hero__grid">
                    
                    <div className="join-hero__content">
                        <h1 className="join-hero__title">WE CAN'T WAIT TO MEET YOU</h1>
                        <p className="join-hero__description">
                            Ready to Visit? Let us know you are coming so we can better serve you on your first visit.
                        </p>
                    </div>

                    <div className="join-hero__image-first">
                        <img src={joinPhoto1} alt="Church community" />
                    </div>

                    <div className="join-hero__image-second-wrapper">
                        <div className="join-hero__image-second">
                            <img src={joinPhoto2} alt="Church worship" />
                        </div>
                        <p className="join-hero__address">920 Trenton Rd, Fairless Hills PA 19030</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JoinHeroSection;