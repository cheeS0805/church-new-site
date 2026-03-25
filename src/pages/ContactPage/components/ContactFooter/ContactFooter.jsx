import React from 'react';
import './ContactFooter.scss';

const ContactFooter = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="contact-footer">
            <div className="contact-footer__container">
                <p>cmsmasters © {currentYear} / All Rights Reserved</p>
            </div>
        </footer>
    );
};

export default ContactFooter;