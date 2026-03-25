import React from 'react';
import { Link } from 'react-router-dom';
import './JoinNavSection.scss';

const JoinNavSection = () => {
    return (
        <section className="join-nav">
            <div className="join-nav__container">
                <Link to="/" className="join-nav__link">HOME</Link>
                <span className="join-nav__separator">|</span>
                <Link to="/join" className="join-nav__link join-nav__link--active">JOIN IN PERSON</Link>
            </div>
        </section>
    );
};

export default JoinNavSection;