import React from 'react';
import './JoinLocationSection.scss';

const JoinLocationSection = () => {
    return (
        <section className="join-location">
            <div className="join-location__outer">
                <div className="join-location__container">
                    <div className="join-location__grid">
                        
                        <div className="join-location__content">
                            <h2 className="join-location__title">SERVICE TIMES<br />AND LOCATION</h2>
                        </div>

                        <div className="join-location__info">
                            <div className="join-location__info-box">
                                <div className="join-location__item">
                                    <h3 className="join-location__subtitle">SERVICE TIMES:</h3>
                                    <p className="join-location__text">
                                        Sundays at 9:30 am (in English) and 11:30 am (in Ukrainian)
                                    </p>
                                </div>
                                <div className="join-location__item">
                                    <h3 className="join-location__subtitle">ADDRESS</h3>
                                    <p className="join-location__text">
                                        920 Trenton Rd, Fairless Hills PA 19030
                                    </p>
                                </div>
                                <a 
                                    href="https://www.google.com/maps/dir//920+Trenton+Rd+Fairless+Hills,+PA+19030+USA/@40.1857575,-74.832338,19z/data=!4m5!4m4!1m0!1m2!1m1!1s0x89c151261b198351:0xa313c99eac9a59ee"
                                    className="join-location__button"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    GET DIRECTION
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JoinLocationSection;