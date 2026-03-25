import React, { useState, useEffect, useRef } from 'react';
import './JoinPastorsCarouselSection.scss';

import ioannUstenko from '../../../../assets/images/pastors/ioann-ustenko.webp';
import dennisKanchurin from '../../../../assets/images/pastors/dennis-kanchurin.webp';
import andreyVodolazhsky from '../../../../assets/images/pastors/andrey-vodolazhsky.webp';
import nazarUstenko from '../../../../assets/images/pastors/nazar-ustenko.png';
import arturBagdasaryan from '../../../../assets/images/pastors/artur-bagdasaryan.webp';

const JoinPastorsCarouselSection = () => {
    const pastors = [
        { id: 1, name: 'Ioann Ustenko', role: 'SENIOR PASTOR', photo: ioannUstenko },
        { id: 2, name: 'Dennis Kanchurin', role: 'PASTOR', photo: dennisKanchurin },
        { id: 3, name: 'Andrey Vodolazhsky', role: 'PASTOR', photo: andreyVodolazhsky },
        { id: 4, name: 'Nazar Ustenko', role: 'YOUTH PASTOR', photo: nazarUstenko },
        { id: 5, name: 'Artur Bagdasaryan', role: 'PASTOR', photo: arturBagdasaryan }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const autoPlayRef = useRef(null);
    const totalPastors = pastors.length;

    const nextSlide = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrentIndex((prev) => (prev + 1) % totalPastors);
        setTimeout(() => setIsAnimating(false), 500);
    };

    const prevSlide = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrentIndex((prev) => (prev - 1 + totalPastors) % totalPastors);
        setTimeout(() => setIsAnimating(false), 500);
    };

    useEffect(() => {
        if (isAutoPlaying) {
            autoPlayRef.current = setInterval(() => {
                nextSlide();
            }, 4000); 
        }
        
        return () => {
            if (autoPlayRef.current) {
                clearInterval(autoPlayRef.current);
            }
        };
    }, [isAutoPlaying, isAnimating]);

    const handleMouseEnter = () => {
        setIsAutoPlaying(false);
        if (autoPlayRef.current) {
            clearInterval(autoPlayRef.current);
        }
    };

    const handleMouseLeave = () => {
        setIsAutoPlaying(true);
    };

    return (
        <section className="join-pastors-carousel">
            <div className="join-pastors-carousel__outer">
                <div className="join-pastors-carousel__container">
                    <div className="join-pastors-carousel__grid">
                        
                        <div className="join-pastors-carousel__image-col">
                            <div 
                                className="join-pastors-carousel__photo-container"
                                onMouseEnter={handleMouseEnter}
                                onMouseLeave={handleMouseLeave}
                            >
                                <img 
                                    src={pastors[currentIndex].photo} 
                                    alt={pastors[currentIndex].name}
                                    className="join-pastors-carousel__photo"
                                />
                                <div className="join-pastors-carousel__photo-overlay">
                                    <h3 className="join-pastors-carousel__photo-name">{pastors[currentIndex].name}</h3>
                                    <span className="join-pastors-carousel__photo-role">{pastors[currentIndex].role}</span>
                                </div>
                                
                                <button 
                                    className="join-pastors-carousel__arrow join-pastors-carousel__arrow--left"
                                    onClick={prevSlide}
                                    disabled={isAnimating}
                                    aria-label="Previous pastor"
                                >
                                    <svg className="join-pastors-carousel__arrow-icon" viewBox="0 0 320 512">
                                        <path d="M34.52 239.03L228.87 44.69c9.37-9.37 24.57-9.37 33.94 0l22.67 22.67c9.36 9.36 9.37 24.52.04 33.9L131.49 256l154.02 154.75c9.34 9.38 9.32 24.54-.04 33.9l-22.67 22.67c-9.37 9.37-24.57 9.37-33.94 0L34.52 272.97c-9.37-9.37-9.37-24.57 0-33.94z"></path>
                                    </svg>
                                </button>

                                <button 
                                    className="join-pastors-carousel__arrow join-pastors-carousel__arrow--right"
                                    onClick={nextSlide}
                                    disabled={isAnimating}
                                    aria-label="Next pastor"
                                >
                                    <svg className="join-pastors-carousel__arrow-icon" viewBox="0 0 320 512">
                                        <path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"></path>
                                    </svg>
                                </button>
                            </div>
                            
                            <div className="join-pastors-carousel__indicators">
                                {pastors.map((_, idx) => (
                                    <button
                                        key={idx}
                                        className={`join-pastors-carousel__indicator ${idx === currentIndex ? 'active' : ''}`}
                                        onClick={() => {
                                            setIsAutoPlaying(false);
                                            if (autoPlayRef.current) {
                                                clearInterval(autoPlayRef.current);
                                            }
                                            setCurrentIndex(idx);
                                            setTimeout(() => setIsAutoPlaying(true), 3000);
                                        }}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="join-pastors-carousel__text-col">
                            <h2 className="join-pastors-carousel__title">OUR PASTORS</h2>
                            <p className="join-pastors-carousel__text">
                                Our pastoral team works together to guide the spiritual growth and mission of the church. 
                                They lead people to Christ through preaching the Word of God, providing spiritual mentorship, 
                                and offering prayer support. Our pastors help believers grow in faith, overcome life's challenges, 
                                and discover God's will for their lives. They care for the spiritual health of the church community, 
                                providing pastoral care and inspiring people to serve.
                            </p>
                            <p className="join-pastors-carousel__text">
                                The team proclaims the Gospel through preaching, teaching, and personal discipleship, 
                                strengthening communities of believers. They support believers on their journey to spiritual maturity, 
                                helping young people in their faith development, and equipping church members for ministry 
                                and service in God's kingdom.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JoinPastorsCarouselSection;