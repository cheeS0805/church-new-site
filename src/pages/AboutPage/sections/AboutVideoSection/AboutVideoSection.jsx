import React from 'react';
import './AboutVideoSection.scss';

import videoThumbnail from '../../../../assets/images/about/about-video.webp';

const AboutVideoSection = () => {
    return (
        <section className="about-video">
            <div className="about-video__wrapper">
                <img 
                    src={videoThumbnail} 
                    alt="Video preview" 
                    className="about-video__thumbnail"
                />
                
                <a 
                    href="https://www.youtube.com/live/8tsHYjlQ8xY" 
                    className="about-video__play-button"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Play video"
                >
                    <svg className="about-video__play-icon" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" fill="currentColor"/>
                    </svg>
                </a>
            </div>
        </section>
    );
};

export default AboutVideoSection;