import React from 'react';
import './FeaturesSection.scss';

const FeaturesSection = () => {
    return (
        <section className="features-section">
            <div className="features-section__container">
                <div className="features-section__info">
                    <h2 className="features-section__title">Searching for Purpose?</h2>
                    <p className="features-section__description">
                        Amid the busyness and burnout of life, finding direction can be hard – especially <br /> when you feel like just
                        another face in the crowd.
                    </p>
                    <p className="features-section__subtitle">But you don't have to walk alone.</p>
                </div>

                <div className="features-section__grid">
                    <a 
                        href="https://usaregeneration.churchcenter.com/home"
                        className="features-section__card features-section__card--left"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <h3 className="features-section__card-title">Gospel</h3>
                        <p className="features-section__card-text">Good News for Everyone</p>
                    </a>
                    <a 
                        href="https://usaregeneration.churchcenter.com/groups"
                        className="features-section__card features-section__card--center"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <h3 className="features-section__card-title">Life Groups</h3>
                        <p className="features-section__card-text">Friends Becoming Family</p>
                    </a>

                    <a 
                        href="https://usaregeneration.churchcenter.com/calendar?view=gallery"
                        className="features-section__card features-section__card--right"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <h3 className="features-section__card-title">Upcoming Events</h3>
                        <p className="features-section__card-text">Highlights & Happenings</p>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;