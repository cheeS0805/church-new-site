import React, { useState, useEffect, useRef } from 'react';
import './StatsFooter.scss';

const StatsFooter = () => {
    const [counts, setCounts] = useState({
        members: 0,
        children: 0,
        groups: 0,
        students: 0,
        crowns: 0
    });
    
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);
    
    const targetCounts = {
        members: 568,
        children: 250,
        groups: 34,
        students: 3,
        crowns: 1
    };
    
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );
        
        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        
        return () => observer.disconnect();
    }, []);
    
    useEffect(() => {
        if (isVisible) {
            const duration = 2000; 
            const stepTime = 20;
            const steps = duration / stepTime;
            
            const incrementMembers = targetCounts.members / steps;
            const incrementChildren = targetCounts.children / steps;
            const incrementGroups = targetCounts.groups / steps;
            const incrementStudents = targetCounts.students / steps;
            const incrementCrowns = targetCounts.crowns / steps;
            
            let currentStep = 0;
            
            const interval = setInterval(() => {
                currentStep++;
                
                setCounts({
                    members: Math.min(Math.floor(incrementMembers * currentStep), targetCounts.members),
                    children: Math.min(Math.floor(incrementChildren * currentStep), targetCounts.children),
                    groups: Math.min(Math.floor(incrementGroups * currentStep), targetCounts.groups),
                    students: Math.min(Math.floor(incrementStudents * currentStep), targetCounts.students),
                    crowns: Math.min(Math.floor(incrementCrowns * currentStep), targetCounts.crowns)
                });
                
                if (currentStep >= steps) {
                    setCounts(targetCounts);
                    clearInterval(interval);
                }
            }, stepTime);
            
            return () => clearInterval(interval);
        }
    }, [isVisible]);
    
    return (
        <footer className="stats-footer" ref={sectionRef}>
            <div className="stats-footer__container">
                <div className="stats-footer__grid">
                    
                    <div className="stats-footer__item">
                        <span className="stats-footer__number">{counts.members}</span>
                        <span className="stats-footer__label">членів</span>
                    </div>
                    
                    <div className="stats-footer__item">
                        <span className="stats-footer__number">{counts.children}</span>
                        <span className="stats-footer__label">дітей</span>
                    </div>
                    
                    <div className="stats-footer__item">
                        <span className="stats-footer__number">{counts.groups}</span>
                        <span className="stats-footer__label">груп</span>
                    </div>
                    
                    <div className="stats-footer__item">
                        <span className="stats-footer__number">{counts.students}</span>
                        <span className="stats-footer__label">служінь</span>
                    </div>
                    
                    <div className="stats-footer__item">
                        <span className="stats-footer__number">{counts.crowns}</span>
                        <span className="stats-footer__label">ціль</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default StatsFooter;