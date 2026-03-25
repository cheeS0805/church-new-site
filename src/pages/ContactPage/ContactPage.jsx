import React from 'react';
import ContactHeader from './components/ContactHeader';
import ContactFooter from './components/ContactFooter';
import ContactFormSection from './sections/ContactFormSection';
import ContactInfoSection from './sections/ContactInfoSection';
import SocialSection from './sections/SocialSection';
import './ContactPage.scss';

const ContactPage = () => {
    return (
        <div className="contact-page">
            <ContactHeader />
            <div className="contact-page__container">
                <ContactFormSection />
                <ContactInfoSection />
                <SocialSection />
            </div>
            <ContactFooter />
        </div>
    );
};

export default ContactPage;