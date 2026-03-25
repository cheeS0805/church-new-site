import React, { useState } from 'react';
import FAQItem from './FAQItem';
import './FAQSection.scss';

const FAQSection = () => {
    const [openItem, setOpenItem] = useState(null);

    const faqData = [
        {
            id: 1,
            question: "What are your service times?",
            answer: (
                <>
                    <p><strong>SUNDAY</strong></p>
                    <p>9:30 am Service in English and 11:30 am – Service in Ukrainian</p>
                    <p>9:30 am and 11:30 am – Sunday School</p>
                </>
            )
        },
        {
            id: 2,
            question: "Where do I park?",
            answer: "To avoid traffic, we recommend arriving 15-20 minutes early."
        },
        {
            id: 3,
            question: "What are your gatherings like?",
            answer: "First, we must understand church is not a building, a Sunday school class, or a service time. According to scripture, a church gathering is a group of people coming together in Christ and the people are the church. Jesus shows us in Matthew 18 that a gathering can be as little as two people together."
        },
        {
            id: 4,
            question: "What happens when I visit?",
            answer: "The service usually involves the singing of hymns, reading of scripture verses and possibly a psalm. If the church follows a lectionary, the sermon will often be about the scripture lections assigned to that day. Eucharistic churches have usually Holy Communion either every Sunday or several Sundays a month."
        },
        {
            id: 5,
            question: "What should I bring?",
            answer: "There are no rules as to what to bring to church, other than your self, an open heart and mind. Some bring a bible, if you're going to engage in bible study."
        },
        {
            id: 6,
            question: "How should I dress?",
            answer: "We want you to feel comfortable. Whether that means jeans and a t-shirt, business casual or suit and tie, as long as you are actually wearing clothes, you will fit right in."
        },
        {
            id: 7,
            question: "Can I invite people to come with?",
            answer: "Ask your friends if they have a place to worship the Savior and invite them to come worship with you, especially at times like Christmas and Easter. If they aren't Christians, ask them if they'd like to learn more about Jesus Christ and invite them to experience a Christian worship service with you. Remember to show the same respect for their beliefs that you hope they will give yours."
        },
        {
            id: 8,
            question: "What if we didn't answer your question?",
            answer: "There are many questions Christians are asked that the individual Christian is unable to answer. It happens all the time."
        }
    ];

    const toggleItem = (id) => {
        setOpenItem(openItem === id ? null : id);
    };

    return (
        <section className="faq-section">
            <div className="faq-section__container">
                <div className="faq-section__grid">
                    {/* ЛІВИЙ БЛОК: FAQ + текст + кнопка */}
                    <div className="faq-section__left">
                        <div className="faq-section__content">
                            <h2 className="faq-section__title">FAQ</h2>
                            <h3 className="faq-section__subtitle">Find out what to expect</h3>
                            <div className="faq-section__block">
                                <p className="faq-section__description">
                                    Learn more about our values and our story as a church by visiting the about us page.
                                </p>
                                <a href="#" className="faq-section__button">ABOUT US</a>
                            </div>
                        </div>
                    </div>

                    {/* ПРАВИЙ БЛОК: список запитань */}
                    <div className="faq-section__right">
                        <div className="faq-section__list">
                            {faqData.map((item) => (
                                <FAQItem 
                                    key={item.id}
                                    item={item}
                                    isOpen={openItem === item.id}
                                    onToggle={toggleItem}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQSection;