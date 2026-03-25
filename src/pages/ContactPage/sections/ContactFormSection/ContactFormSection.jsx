import React, { useState } from 'react';
import './ContactFormSection.scss';
import contactImage from '../../../../assets/images/contact/contact-hero.webp';

const ContactFormSection = () => {
    const [formData, setFormData] = useState({ firstName: '', email: '', message: '' });
    const [messageLength, setMessageLength] = useState(0);
    const MAX_LENGTH = 180;
    const [errors, setErrors] = useState({ firstName: '', email: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (name === 'message') setMessageLength(value.length);
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.firstName.trim()) newErrors.firstName = "This field is required. Please input your name.";
        if (!formData.email.trim()) newErrors.email = "This field is required. Please input a valid email.";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Please enter a valid email address.";
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validateForm();
        if (Object.keys(newErrors).length === 0) {
            alert('Thank you! Your message has been sent.');
            setFormData({ firstName: '', email: '', message: '' });
            setMessageLength(0);
            setErrors({});
        } else {
            setErrors(newErrors);
        }
    };

    return (
        <section className="contact-form-section">
            <div className="contact-form-section__row">
                <div className="contact-form-section__image-col">
                    <img 
                        src={contactImage} 
                        alt="Church" 
                        className="contact-form-section__image" 
                    />
                    <a 
                        href="https://usaregeneration.churchcenter.com/people/forms/394490" 
                        className="contact-form-section__join-button" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        ДОЛУЧИТИСЯ ДО ЦЕРКВИ | JOIN THE REGENERATION
                    </a>
                </div>

                <div className="contact-form-section__form-col">
                    <h2 className="contact-form-section__title">Ask a Question</h2>
                    <p className="contact-form-section__description">
                        If you have any questions, you can contact us. Please, fill out the form below.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div className="contact-form-section__field">
                            <label className="contact-form-section__label">FIRST NAME/IM'Я *</label>
                            <input 
                                type="text" 
                                name="firstName" 
                                value={formData.firstName} 
                                onChange={handleChange} 
                                className="contact-form-section__input" 
                            />
                            {errors.firstName && <div className="contact-form-section__error">{errors.firstName}</div>}
                        </div>

                        <div className="contact-form-section__field">
                            <label className="contact-form-section__label">EMAIL ADDRESS/ЕЛЕКТРОННА АДРЕСА *</label>
                            <input 
                                type="email" 
                                name="email" 
                                value={formData.email} 
                                onChange={handleChange} 
                                className="contact-form-section__input" 
                            />
                            {errors.email && <div className="contact-form-section__error">{errors.email}</div>}
                        </div>

                        <div className="contact-form-section__field">
                            <label className="contact-form-section__label">MESSAGE/ПОВІДОМЛЕННЯ</label>
                            <textarea 
                                name="message" 
                                value={formData.message} 
                                onChange={handleChange} 
                                maxLength={MAX_LENGTH} 
                                rows="5" 
                                className="contact-form-section__textarea"
                            />
                            <div className="contact-form-section__counter">{messageLength} / {MAX_LENGTH}</div>
                        </div>

                        <button type="submit" className="contact-form-section__submit">
                            SUBMIT/НАДІСЛАТИ
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactFormSection;