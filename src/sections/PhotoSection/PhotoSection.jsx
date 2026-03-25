import React from 'react';
import './PhotoSection.scss';

import churchPhoto from '../../assets/images/church/photo-hero.jpg';

const PhotoSection = () => {
    return (
        <section className="photo-section" aria-label="Church interior photo gallery">
            <div className="photo-section__wrapper">
                <img 
                    src={churchPhoto}
                    alt="" 
                    className="photo-section__img"
                    oading="lazy"
                />
            </div>
        </section>
    );
};

export default PhotoSection;