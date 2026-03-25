import React from 'react';
import { Link } from 'react-router-dom';
import './InfoSection.scss';

const InfoSection = () => {
    return (
        <section className="info-section" aria-labelledby="info-section-title">
            <div className="info-section__content">
                <span className="info-section__label">
                    WELCOMING YOU INTO GOD'S FAMILY
                </span>
                <h1 id="info-section-title" className="info-section__title">
                    Jesus is Lord! He is at the heart of our life together as a church, and he wants to be at the centre of your
                    life as well. Why don't you come and join us?
                </h1>
                <Link to="/join" className="button button--primary">
                    FIND OUT MORE
                </Link>
            </div>

            <div className="info-section__sidebar">
                <div className="info-section__row">
                    <h2 className="info-section__heading">ADDRESS</h2>
                    <p className="info-section__text">
                        920 Trenton Rd, Fairless Hills PA 19030
                    </p>
                </div>

                <div className="info-section__row">
                    <h2 className="info-section__heading">SERVICE TIMES:</h2>
                    <div className="info-section__text">
                        <p>Sundays</p>
                        <p>9:30 am English service</p>
                        <p>11:30 am Ukrainian service</p>
                        <p>6:00 pm Evening service</p>
                    </div>
                </div>

                <div className="info-section__events">

                    <a 
                        href="https://usaregeneration.churchcenter.com/calendar?view=gallery"
                        className="info-section__event-link"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <h2 className="info-section__event-title">Upcoming Events</h2>
                    </a>
                    <div className="info-section__event-item">
                        <span>Christmas</span>
                        <span className="info-section__date">DEC 25</span>
                    </div>
                    <div className="info-section__event-item">
                        <span>Prayer Week</span>
                        <span className="info-section__date">JAN 5-9</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InfoSection;