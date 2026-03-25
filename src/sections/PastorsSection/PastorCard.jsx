import React from 'react';

import facebookIcon from '../../assets/images/icons/icon-facebook.svg';
import youtubeIcon from '../../assets/images/icons/icon-youtube.png';

const PastorCard = ({ pastor }) => {
    const { name, role, photo, description, social } = pastor;
    
    return (
        <div className="pastors-section__card">
            <div className="pastors-section__image-wrapper">
                <img 
                    src={photo}
                    alt={name}  
                    className="pastors-section__img" 
                    loading="lazy"
                />

                <div className="pastors-section__social-overlay">
                    {social.facebook && (
                        <a 
                            href={social.facebook}
                            className="pastors-section__social-link" 
                            aria-label={`Facebook сторінка пастора ${name}`}  
                            target="_blank" 
                            rel="noopener noreferrer">
                            <img 
                                src={facebookIcon} 
                                alt=""  
                                className="pastors-section__social-icon" 
                            />
                        </a>
                    )}
                    {social.youtube && (
                        <a 
                            href={social.youtube}
                            className="pastors-section__social-link" 
                            aria-label={`YouTube канал пастора ${name}`}  
                            target="_blank" 
                            rel="noopener noreferrer">
                            <img 
                                src={youtubeIcon}
                                alt=""  
                                className="pastors-section__social-icon" 
                            />
                        </a>
                    )}
                </div>
            </div>

            <div className="pastors-section__content">
                <h3 className="pastors-section__name">{name}</h3>
                <span className="pastors-section__position">{role}</span>
                <p className="pastors-section__description">{description}</p>
            </div>
        </div>
    );
};

export default PastorCard;