import React, { useState } from 'react';
import './AboutValuesSection.scss';

const AboutValuesSection = () => {
    const [openValue, setOpenValue] = useState(null);

    const values = [
        { 
            id: 1, 
            title: 'UNITY',
            description: 'We stand united in vision, mission, and relationships, building a culture of trust and peace.'
        },
        { 
            id: 2, 
            title: 'DEDICATION',
            description: 'We are devoted to Christ, His Church, and the ministry, serving faithfully and responsibly.'
        },
        { 
            id: 3, 
            title: 'EXCELLENCE',
            description: 'We aim to do everything with the highest quality, as for the Lord, with attention to detail and a servant’s heart.'
        },
        { 
            id: 4, 
            title: 'RELEVANCE',
            description: 'We strive to be clear and relevant today while keeping the truth of the Gospel unchanged.'
        },
        { 
            id: 5, 
            title: 'CHRIST-CENTEREDNESS',
            description: 'An ongoing, shared process of knowing GodChrist is the center of our life, teaching, worship, and ministry. Everything we do is aimed at bringing Him glory. and being transformed into the image of Christ by the power of the Holy Spirit.'
        }
    ];

    const toggleValue = (id) => {
        setOpenValue(openValue === id ? null : id);
    };

    return (
        <section className="about-values">
            <div className="about-values__container">
                
                <h2 className="about-values__main-title">
                    What principles or standards define our culture, decisions, and priorities?
                </h2>

                <div className="about-values__columns">
                    
                    <div className="about-values__left">
                        <div className="about-values__church">
                            <span className="about-values__church-text">CHURCH VALUES</span>
                        </div>
                    </div>

                    <div className="about-values__right">
                        <div className="about-values__list">
                            {values.map((value) => (
                                <div key={value.id} className="about-values__item">
                                    <div 
                                        className="about-values__header"
                                        onClick={() => toggleValue(value.id)}
                                    >
                                        <h4 className="about-values__title">{value.title}</h4>
                                        <span className="about-values__icon">
                                            {openValue === value.id ? '−' : '+'}
                                        </span>
                                    </div>
                                    
                                    {openValue === value.id && (
                                        <div className="about-values__description">
                                            <p>{value.description}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutValuesSection;