import React from 'react';
import { Link } from 'react-router-dom';
import './BeliefsSection.scss';

import churchCommunity from '../../assets/images/church/beliefs-hero.webp'; 

const BeliefsSection = () => {
    return (
        <section className="beliefs-section">
            <div className="beliefs-section__container">
                <div className="beliefs-section__grid">
                    
                    <div className="beliefs-section__wrapper">
                        <div className="beliefs-section__top">
                            <span className="beliefs-section__label">
                                BELIEFS THAT UNITE US
                            </span>
                            <h2 className="beliefs-section__title">
                                Experience the life change that only comes through the gospel
                            </h2>
                        </div>

                        <div className="beliefs-section__bottom">
                            <p className="beliefs-section__description">
                                Our community makes us unique. They have an energy that reverberates around them. Their mission in life is to ensure the wonder in the world is not overlooked.
                            </p>
                            <Link to="/contact" className="beliefs-section__button">
                                MORE ABOUT US
                            </Link>
                        </div>
                    </div>

                    
                    <div className="beliefs-section__image">
                        <img 
                            src={churchCommunity} 
                            alt="Church community" 
                            className="beliefs-section__img"
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BeliefsSection;