import React from 'react';
import './AboutHeroSection.scss';
import aboutHeroImage from '../../../../assets/images/about/about-hero.jpg';

const AboutHeroSection = () => {
    return (
        <section className="about-hero">
            <img 
                src={aboutHeroImage} 
                alt="About us" 
                className="about-hero__image"
            />
            <div className="about-hero__overlay"></div>
        </section>
    );
};

export default AboutHeroSection;