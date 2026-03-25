import React from 'react';
import './AboutMissionSection.scss';

const AboutMissionSection = () => {
    return (
        <section className="about-mission">
            <div className="about-mission__outer">
                <div className="about-mission__inner">
                    
                    <div className="about-mission__row">
                        <div className="about-mission__card about-mission__card--title">
                            <h2 className="about-mission__heading">MISSION</h2>
                        </div>
                        <div className="about-mission__card about-mission__card--text">
                            <p className="about-mission__paragraph">
                                Helping people find and follow Jesus
                            </p>
                        </div>
                    </div>

                    <div className="about-mission__row">
                        <div className="about-mission__card about-mission__card--title">
                            <h2 className="about-mission__heading">VISION</h2>
                        </div>
                        <div className="about-mission__card about-mission__card--text">
                            <p className="about-mission__paragraph">
                                Delighting in Christ, we cultivate a family atmosphere, build up in biblical truth, 
                                joyfully serve others, and proclaim the Good News to all people.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMissionSection;