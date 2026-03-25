import React from 'react';
import './JoinExpectSection.scss';

const JoinExpectSection = () => {
    const expectations = [
        {
            id: 1,
            text: "No matter where you're from or your background, we invite you to join us at Regeneration Church!"
        },
        {
            id: 2,
            text: "We encourage you to arrive 15-20 minutes early to ensure a spot in the auditorium. A parking team member will help you find a spot in the lot."
        },
        {
            id: 3,
            text: "Before you go into service, feel free to stop by the Cafe for a coffee or seasonal drink."
        },
        {
            id: 4,
            text: "As you walk into service, our ushers will help you find your seat."
        },
        {
            id: 5,
            text: "You can then expect to experience inspiring and authentic worship and a Bible focused message."
        },
        {
            id: 6,
            text: "On your way out, stop by the Welcome Center to say hello and pick up your gift if you haven’t already. We can’t wait to meet you!"
        }
    ];

    return (
        <section className="join-expect">
            <div className="join-expect__outer">
                <div className="join-expect__container">
                    <h2 className="join-expect__title">WHAT TO EXPECT</h2>
                    
                    <div className="join-expect__grid">
                        <div className="join-expect__item">
                            <span className="join-expect__number">1</span>
                            <p className="join-expect__text">
                                No matter where you're from or your background, we invite you to join us at Regeneration Church!
                            </p>
                        </div>
                        
                        <div className="join-expect__item">
                            <span className="join-expect__number">2</span>
                            <p className="join-expect__text">
                                We encourage you to arrive 15-20 minutes early to ensure a spot in the auditorium. A parking team member will help you find a spot in the lot.
                            </p>
                        </div>
                        
                        <div className="join-expect__item">
                            <span className="join-expect__number">3</span>
                            <p className="join-expect__text">
                                Before you go into service, feel free to stop by the Cafe for a coffee or seasonal drink.
                            </p>
                        </div>
                        
                        <div className="join-expect__item">
                            <span className="join-expect__number">4</span>
                            <p className="join-expect__text">
                                As you walk into service, our ushers will help you find your seat.
                            </p>
                        </div>
                        
                        <div className="join-expect__item">
                            <span className="join-expect__number">5</span>
                            <p className="join-expect__text">
                                You can then expect to experience inspiring and authentic worship and a Bible focused message.
                            </p>
                        </div>

                        <div className="join-expect__item">
                            <span className="join-expect__number">6</span>
                            <p className="join-expect__text">
                                On your way out, stop by the Welcome Center to say hello and pick up your gift if you haven't already. We can't wait to meet you!
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JoinExpectSection;