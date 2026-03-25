import React from 'react';
import './SermonSection.scss';
import videoThumbnail from '../../assets/images/sermon/video-thumbnail.jpg';

const SermonSection = () => {
    return (
        <section className="sermon-section" aria-labelledby="sermon-title">
            <div className="sermon-section__container">
                <span className="sermon-section__label">POWERFUL & LIFE-CHANGING</span>

                <div className="sermon-section__grid">
                    <div className="sermon-section__content">
                        <h2 id="sermon-title" className="sermon-section__title">Watch the Latest Sermon</h2>
                        <a href="https://www.youtube.com/channel/UCuWnBqx7nfF8fdBisvg1ksg/videos" className="sermon-section__button" target="_blank" rel="noopener noreferrer">
                            SERMONS ARCHIVE
                        </a>
                    </div>

                    <div className="sermon-section__video">
                        <div className="sermon-section__video-container">
                            <div className="sermon-section__video-wrap">
                                <div className="sermon-section__video-inner">
                                    <a href="https://www.youtube.com/live/8tsHYjlQ8xY" className="sermon-section__thumbnail-link" target="_blank" rel="noopener noreferrer">
                                        <img src={videoThumbnail} alt="Watch sermon" className="sermon-section__thumbnail" />
                                        <div className="sermon-section__play-button">
                                            <svg className="sermon-section__play-icon" viewBox="0 0 24 24">
                                                <path d="M8 5v14l11-7z" fill="currentColor"/>
                                            </svg>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SermonSection;