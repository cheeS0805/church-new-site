import React from 'react';
import { Link } from 'react-router-dom';
import './HeroSection.scss';
import heroBackground from '../../assets/images/hero/bg-hero.jpg';

const HeroSection = () => {
    return (
        <section
            className="hero-section"
            style={{
                background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroBackground}) center/cover no-repeat`
            }}
        >
            <div className="hero-section__container">  
                <div className="hero-section__content">
                    <h1 className="hero-section__title">
                        Helping people find and follow Jesus
                    </h1>
                    <p className="hero-section__subtitle">
                        Come to know Jesus and live out your life's purpose.
                    </p>
                    <div className="hero-section__actions">
                        <Link to="/join" className="button button--primary">
                            JOIN IN PERSON
                        </Link>
                        <a 
                            href="https://uaregeneration.online.church/"
                            className="button button--outline"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            WATCH ONLINE
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;