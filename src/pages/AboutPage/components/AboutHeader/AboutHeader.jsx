import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';  
import './AboutHeader.scss';

const AboutHeader = () => {
    const [isLanguageOpen, setIsLanguageOpen] = useState(false);
    const [isResourcesOpen, setIsResourcesOpen] = useState(false);
    const location = useLocation();  

    return (
        <header className="about-header">
            <div className="about-header__container">
                <div className="about-header__inner">
                   
                    <a href="/" className="about-header__logo" aria-label="На головну"> 
                        <img 
                            src="https://usaregeneration.church/wp-content/uploads/2025/11/logo_fav.png" 
                            alt="Логотип церкви"  
                        />
                    </a>

                    
                    <nav className="about-header__menu" aria-label="Головне меню"> 
                        <ul className="about-header__list">
                            <li>
                                <Link 
                                    to="/" 
                                    className={`about-header__link ${location.pathname === '/' ? 'active' : ''}`}
                                >
                                    HOME
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    to="/about" 
                                    className={`about-header__link ${location.pathname === '/about' ? 'active' : ''}`}
                                >
                                    ABOUT US
                                </Link>
                            </li>
                            
                            <li 
                                className="about-header__resources-item"
                                onMouseEnter={() => setIsResourcesOpen(true)}
                                onMouseLeave={() => setIsResourcesOpen(false)}
                                onClick={() => setIsResourcesOpen(prev => !prev)}
                            >
                                <a 
                                    className="about-header__link about-header__link--resources" 
                                    href="#"
                                    aria-expanded={isResourcesOpen}  
                                    aria-haspopup="true"              
                                >
                                    RESOURCES
                                    <svg 
                                        className="about-header__resources-arrow" 
                                        viewBox="0 0 24 24" 
                                        width="12" 
                                        height="12"
                                        aria-hidden="true" 
                                    >
                                        <path d="M7 10l5 5 5-5z" fill="currentColor"/>
                                    </svg>
                                </a>
                                
                                {isResourcesOpen && (
                                    <div 
                                        className="about-header__resources-dropdown"
                                        role="menu"  
                                    >
                                        <Link 
                                            to="/catechism-ua" 
                                            className={`about-header__resources-item-link ${location.pathname === '/catechism-ua' ? 'active' : ''}`}
                                        >
                                            CATECHISM UA
                                        </Link>
                                        <Link 
                                            to="/catechism-ru" 
                                            className={`about-header__resources-item-link ${location.pathname === '/catechism-ru' ? 'active' : ''}`}
                                        >
                                            CATECHISM RU
                                        </Link>
                                    </div>
                                )}
                            </li>
                            
                            <li>
                                <Link 
                                    to="/contact" 
                                    className={`about-header__link ${location.pathname === '/contact' ? 'active' : ''}`}
                                >
                                    CONTACTS
                                </Link>
                            </li>
                            
                            <li 
                                className="about-header__language-item"
                                onMouseEnter={() => setIsLanguageOpen(true)}
                                onMouseLeave={() => setIsLanguageOpen(false)}
                                onClick={() => setIsLanguageOpen(prev => !prev)} 
                            >
                                <a 
                                    className="about-header__link about-header__link--language" 
                                    href="#"
                                    aria-expanded={isLanguageOpen}  
                                    aria-haspopup="true"             
                                >
                                    EN/УКР
                                    <svg 
                                        className="about-header__language-arrow" 
                                        viewBox="0 0 24 24" 
                                        width="12" 
                                        height="12"
                                        aria-hidden="true"  
                                    >
                                        <path d="M7 10l5 5 5-5z" fill="currentColor"/>
                                    </svg>
                                </a>
                                
                                {isLanguageOpen && (
                                    <div 
                                        className="about-header__dropdown"
                                        role="menu"  
                                    >
                                        <a 
                                            href="#" 
                                            className="about-header__dropdown-item"
                                            role="menuitem" 
                                        >
                                            Українська
                                        </a>
                                        <a 
                                            href="#" 
                                            className="about-header__dropdown-item"
                                            role="menuitem"  
                                        >
                                            English
                                        </a>
                                    </div>
                                )}
                            </li>
                            
                            <li>
                                <Link 
                                    to="#" 
                                    className={`about-header__link ${location.pathname === '/donate' ? 'active' : ''}`}
                                >
                                    DONATE
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    
                    <div className="about-header__action">
                        <a 
                            href="#" 
                            className="about-header__button"
                            aria-label="Пожертвувати"  
                        >
                            <svg 
                                className="about-header__button-icon" 
                                aria-hidden="true"  
                                viewBox="0 0 512 512"
                            >
                                <path d="M256 416c114.9 0 208-93.1 208-208S370.9 0 256 0 48 93.1 48 208s93.1 208 208 208zM233.8 97.4V80.6c0-9.2 7.4-16.6 16.6-16.6h11.1c9.2 0 16.6 7.4 16.6 16.6v17c15.5.8 30.5 6.1 43 15.4 5.6 4.1 6.2 12.3 1.2 17.1L306 145.6c-3.8 3.7-9.5 3.8-14 1-5.4-3.4-11.4-5.1-17.8-5.1h-38.9c-9 0-16.3 8.2-16.3 18.3 0 8.2 5 15.5 12.1 17.6l62.3 18.7c25.7 7.7 43.7 32.4 43.7 60.1 0 34-26.4 61.5-59.1 62.4v16.8c0 9.2-7.4 16.6-16.6 16.6h-11.1c-9.2 0-16.6-7.4-16.6-16.6v-17c-15.5-.8-30.5-6.1-43-15.4-5.6-4.1-6.2-12.3-1.2-17.1l16.3-15.5c3.8-3.7 9.5-3.8 14-1 5.4 3.4 11.4 5.1 17.8 5.1h38.9c9 0 16.3-8.2 16.3-18.3 0-8.2-5-15.5-12.1-17.6l-62.3-18.7c-25.7-7.7-43.7-32.4-43.7-60.1.1-34 26.4-61.5 59.1-62.4zM480 352h-32.5c-19.6 26-44.6 47.7-73 64h63.8c5.3 0 9.6 3.6 9.6 8v16c0 4.4-4.3 8-9.6 8H73.6c-5.3 0-9.6-3.6-9.6-8v-16c0-4.4 4.3-8 9.6-8h63.8c-28.4-16.3-53.3-38-73-64H32c-17.7 0-32 14.3-32 32v96c0 17.7 14.3 32 32 32h448c17.7 0 32-14.3 32-32v-96c0-17.7-14.3-32-32-32z"></path>
                            </svg>
                            DONATE
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default AboutHeader;