import React from 'react';

const FAQItem = ({ item, isOpen, onToggle }) => {
    return (
        <div className="faq-section__item">
            <div 
                className={`faq-section__question ${isOpen ? 'active' : ''}`}
                onClick={() => onToggle(item.id)}
            >
                {item.question}
                <span className="faq-section__icon">
                    {isOpen ? '−' : '+'}
                </span>
            </div>
            
            {isOpen && (
                <div className="faq-section__answer">
                    {item.answer}
                </div>
            )}
        </div>
    );
};

export default FAQItem;