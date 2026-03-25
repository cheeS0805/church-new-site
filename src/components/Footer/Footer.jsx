import React from 'react';
import './Footer.scss';

import facebookIcon from '../../assets/images/icons/icon-facebook.svg';  
import youtubeIcon from '../../assets/images/icons/icon-youtube.png';
import instagramIcon from '../../assets/images/icons/icon-instagram.png';

import gallery1 from '../../assets/images/gallery/gallery-1.png';
import gallery2 from '../../assets/images/gallery/gallery-2.png';
import gallery3 from '../../assets/images/gallery/gallery-3.png';
import gallery4 from '../../assets/images/gallery/gallery-4.png';
import gallery5 from '../../assets/images/gallery/gallery-5.png';
import gallery6 from '../../assets/images/gallery/gallery-6.png';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const galleryImages = [
        { id: 1, src: gallery1, alt: "Дівчина посміхається" },
        { id: 2, src: gallery2, alt: "Люди готують їжу на кухні" },
        { id: 3, src: gallery3, alt: "Смачна іжа" },
        { id: 4, src: gallery4, alt: "Молитва" },
        { id: 5, src: gallery5, alt: "Фото усміхнених дівчат" },
        { id: 6, src:  gallery6, alt: "Прославлення у піснях" }
    ];

    return (
        <footer className="footer" role="contentinfo">
            <div className="footer__container">
                <div className="footer__content">
                    <h2 className="footer__title">Connect With Us</h2>  
                    <p className="footer__description">
                        Check out what we've been up to within the church and our community on our page.
                    </p>
                </div>

                <div className="footer__social" aria-label="Соціальні мережі">
                    <a
                        href="https://www.facebook.com/thruChristalone/"
                        className="footer__social-link footer__social-link--facebook"
                        aria-label="Facebook сторінка церкви"  
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                       <img 
                           src={facebookIcon} 
                           alt="" 
                           className="footer__social-icon" 
                       />
                    </a>
                    <a
                        href="https://www.youtube.com/c/RegenerationChurch"
                        className="footer__social-link footer__social-link--youtube"
                        aria-label="YouTube канал церкви" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        <img 
                            src={youtubeIcon} 
                            alt=""  
                            className="footer__social-icon" 
                        />
                    </a>
                     <a
                        href="https://www.instagram.com/regeneration_church"
                        className="footer__social-link footer__social-link--instagram"
                        aria-label="Instagram сторінка церкви" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        <img 
                            src={instagramIcon} 
                            alt=""  
                            className="footer__social-icon" 
                        />
                    </a>
                </div>

                
                <div className="footer__gallery" aria-label="Галерея зображень церкви"> 
                    {galleryImages.map((image) => (
                        <div key={image.id} className="footer__gallery-item">
                            <img 
                                src={image.src} 
                                alt={image.alt} 
                                className="footer__gallery-image"
                                loading="lazy"  
                            />
                        </div>
                    ))}
                </div>

                <div className="footer__copyright">
                    <p>cmsmasters © {currentYear} / All Rights Reserved</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;