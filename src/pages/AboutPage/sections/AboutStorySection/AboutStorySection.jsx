import React from 'react';
import './AboutStorySection.scss';

import storyImage from '../../../../assets/images/about/story-image.webp';

const AboutStorySection = () => {
    return (
        <section className="about-story">
            <div className="about-story__container">
                <div className="about-story__grid">
                    
                    <div className="about-story__content">
                        <h2 className="about-story__title">Our Story</h2>
                        <p className="about-story__text">
                            Experience the joy of worship in a dynamic and welcoming environment. 
                            Our services blend traditional Baptist values with contemporary expressions 
                            of faith, creating a space where individuals can connect with God through 
                            heartfelt worship and inspirational teachings.
                        </p>
                        <p className="about-story__text">
                            At our church, we believe in being the hands and feet of Jesus in our community. 
                            Through outreach programs, community events, and charitable initiatives, 
                            we actively seek to make a positive impact and demonstrate God's love in tangible ways.
                        </p>
                    </div>

                    <div className="about-story__image-col">
                        <img 
                            src={storyImage} 
                            alt="Our church community" 
                            className="about-story__image"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutStorySection;