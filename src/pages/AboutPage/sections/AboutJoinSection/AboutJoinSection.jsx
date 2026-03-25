import React from 'react';
import { Link } from 'react-router-dom';
import './AboutJoinSection.scss';

import joinImage from '../../../../assets/images/about/join-about.webp';

const AboutJoinSection = () => {
    return (
        <section className="about-join">
            <div className="about-join__container">
                <div className="about-join__grid">
                    
                    <div className="about-join__image-col">
                        <img 
                            src={joinImage} 
                            alt="Church community" 
                            className="about-join__image"
                        />
                    </div>

                    <div className="about-join__content">
                        <h2 className="about-join__title">Join us this Sunday</h2>
                        <p className="about-join__description">
                            Our community makes us unique. They have an energy that reverberates around them. 
                            Their mission in life is to ensure the wonder in the world is not overlooked.
                        </p>
                        <Link to="/join" className="about-join__button">
                            ATTEND SERVICE IN PERSON
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutJoinSection;