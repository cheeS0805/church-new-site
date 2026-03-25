import React from 'react';
import './SocialSection.scss';

import facebookIcon from '../../../../assets/images/icons/icon-facebook.svg';
import youtubeIcon from '../../../../assets/images/icons/icon-youtube.png';
import instagramIcon from '../../../../assets/images/icons/icon-instagram.png';

const SocialSection = () => {
    return (
        <section className="social-section">
            <div className="social-section__container">
                <div className="social-section__social">
                    <a 
                        href="https://www.facebook.com/thruChristalone/" 
                        className="social-section__social-link social-section__social-link--facebook"
                        target="_blank" 
                        rel="noopener noreferrer"
                        aria-label="Facebook сторінка церкви"
                    >
                        <img 
                            src={facebookIcon} 
                            alt="" 
                            className="social-section__social-icon" 
                        />
                    </a>
                    
                    <a 
                        href="https://www.youtube.com/c/RegenerationChurch" 
                        className="social-section__social-link social-section__social-link--youtube"
                        target="_blank" 
                        rel="noopener noreferrer"
                        aria-label="YouTube канал церкви"
                    >
                        <img 
                            src={youtubeIcon} 
                            alt="" 
                            className="social-section__social-icon" 
                        />
                    </a>
                    
                    <a 
                        href="https://www.instagram.com/regeneration_church" 
                        className="social-section__social-link social-section__social-link--instagram"
                        target="_blank" 
                        rel="noopener noreferrer"
                        aria-label="Instagram сторінка церкви"
                    >
                        <img 
                            src={instagramIcon} 
                            alt="" 
                            className="social-section__social-icon" 
                        />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default SocialSection;