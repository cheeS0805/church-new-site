import React from 'react';
import './FooterTopSection.scss';

import facebookIcon from '../../../../../../assets/images/icons/icon-facebook.svg';
import youtubeIcon from '../../../../../../assets/images/icons/icon-youtube.png';
import instagramIcon from '../../../../../../assets/images/icons/icon-instagram.png';

const FooterTopSection = () => {
    return (
        <div className="footer-top">
            <div className="footer-top__content">
                <h2 className="footer-top__title">Connect With Us</h2>
                <p className="footer-top__description">
                    Check out what we've been up to within the church and our community on our page.
                </p>
            </div>

            <div className="footer-top__social" aria-label="Соціальні мережі">
                <a
                    href="https://www.facebook.com/thruChristalone/"
                    className="footer-top__social-link footer-top__social-link--facebook"
                    aria-label="Facebook сторінка церкви"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <img
                        src={facebookIcon}
                        alt=""
                        className="footer-top__social-icon"
                    />
                </a>
                <a
                    href="https://www.youtube.com/c/RegenerationChurch"
                    className="footer-top__social-link footer-top__social-link--youtube"
                    aria-label="YouTube канал церкви"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <img
                        src={youtubeIcon}
                        alt=""
                        className="footer-top__social-icon"
                    />
                </a>
                <a
                    href="https://www.instagram.com/regeneration_church"
                    className="footer-top__social-link footer-top__social-link--instagram"
                    aria-label="Instagram сторінка церкви"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <img
                        src={instagramIcon}
                        alt=""
                        className="footer-top__social-icon"
                    />
                </a>
            </div>
        </div>
    );
};

export default FooterTopSection;