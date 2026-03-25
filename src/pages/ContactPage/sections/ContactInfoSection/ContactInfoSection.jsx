import React from 'react';
import './ContactInfoSection.scss';

const ContactInfoSection = () => {
    return (
        <section className="contact-info-section">
            <div className="contact-info-section__container">
                <div className="contact-info-section__grid">
                    
                    <div className="contact-info-section__text-col">
                        <h2 className="contact-info-section__title">Contact Information</h2>
                        <p className="contact-info-section__description">
                            Welcome to our church community! If you have any questions, need information, 
                            or wish to connect with us, feel free to reach out.
                        </p>
                        
                        <div className="contact-info-section__block">
                            <h3 className="contact-info-section__subtitle">ADDRESS:</h3>
                            <p className="contact-info-section__text">
                                920 Trenton Rd, Fairless Hills PA 19030
                            </p>
                        </div>
                        
                        <div className="contact-info-section__block">
                            <h3 className="contact-info-section__subtitle">SERVICE TIMES:</h3>
                            <p className="contact-info-section__text">
                                Sundays at 9:30 am and 11:30 am
                            </p>
                        </div>
                        
                        <div className="contact-info-section__block">
                            <h3 className="contact-info-section__subtitle">TEXT US</h3>
                            <a href="tel:+12159678777" className="contact-info-section__phone">
                                +12159678777
                            </a>
                        </div>
                    </div>

                    <div className="contact-info-section__map-col">
                        <div className="contact-info-section__map-container">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3058.4239!2d-74.852!3d40.178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c151261b198351%3A0xa313c99eac9a59ee!2s920%20Trenton%20Rd%2C%20Fairless%20Hills%2C%20PA%2019030!5e0!3m2!1sen!2sus!4v1234567890"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Church location"
                                className="contact-info-section__map"
                            />
                        </div>
                        <div className="contact-info-section__map-credit">
                            Google | Комбінації клавіш | Дані карт ©2026 | Умови | Повідомити про помилку на карті
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactInfoSection;