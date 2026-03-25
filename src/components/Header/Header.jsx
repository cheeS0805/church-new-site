import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';  
import { useTranslation } from 'react-i18next';
 
import LogoChurch from '../../assets/images/icons/logo-church.png';

import './Header.scss';

const Header = () => {
    const [isLanguageOpen, setIsLanguageOpen] = useState(false);
    const [isResourcesOpen, setIsResourcesOpen] = useState(false);
    const location = useLocation();  
    const { t, i18n } = useTranslation();

    const changeLanguage = (lang) => {
        i18n.changeLanguage(lang);
        setIsLanguageOpen(false);
    };

    return (
        <header className="header">
            <div className="header__container">
                <div className="header__inner">
                   
                    <a href="/" className="header__logo" aria-label="На головну"> 
                        <img 
                            src={LogoChurch}
                            alt="Логотип церкви"  
                        />
                    </a>

                    
                    <nav className="header__menu" aria-label="Головне меню"> 
                        <ul className="header__list">
                            <li>
                                <Link 
                                    to="/" 
                                    className={`header__link ${location.pathname === '/' ? 'active' : ''}`}
                                >
                                    {t('home')}
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    to="/about" 
                                    className={`header__link ${location.pathname === '/about' ? 'active' : ''}`}
                                >
                                    {t('about_us')}
                                </Link>
                            </li>
                            
                            <li 
                                className="header__resources-item"
                                onMouseEnter={() => setIsResourcesOpen(true)}
                                onMouseLeave={() => setIsResourcesOpen(false)}
                                onClick={() => setIsResourcesOpen(prev => !prev)}
                            >
                                <a 
                                    className="header__link header__link--resources" 
                                    href="#"
                                    aria-expanded={isResourcesOpen}  
                                    aria-haspopup="true"              
                                >
                                    {t('resources')}
                                    <svg 
                                        className="header__resources-arrow" 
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
                                        className="header__resources-dropdown"
                                        role="menu"  
                                    >
                                        <Link 
                                            to="/catechism-ua" 
                                            className={`header__resources-item-link ${location.pathname === '/catechism-ua' ? 'active' : ''}`}
                                        >
                                            {t('catechism_ua')}
                                        </Link>
                                        <Link 
                                            to="/catechism-ru" 
                                            className={`header__resources-item-link ${location.pathname === '/catechism-ru' ? 'active' : ''}`}
                                        >
                                            {t('catechism_ru')}
                                        </Link>
                                    </div>
                                )}
                            </li>
                            
                            <li>
                                <Link 
                                    to="/contact" 
                                    className={`header__link ${location.pathname === '/contact' ? 'active' : ''}`}
                                >
                                    {t('contacts')}
                                </Link>
                            </li>
                            
                            <li 
                                className="header__language-item"
                                onMouseEnter={() => setIsLanguageOpen(true)}
                                onMouseLeave={() => setIsLanguageOpen(false)}
                                onClick={() => setIsLanguageOpen(prev => !prev)} 
                            >
                                <a 
                                    className="header__link header__link--language" 
                                    href="#"
                                    aria-expanded={isLanguageOpen}  
                                    aria-haspopup="true"             
                                >
                                    {i18n.language === 'uk' ? 'УКР' : 'EN'}
                                    <svg 
                                        className="header__language-arrow" 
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
                                        className="header__dropdown"
                                        role="menu"  
                                    >
                                        <a 
                                            href="#" 
                                            className="header__dropdown-item"
                                            role="menuitem" 
                                            onClick={(e) => {
                                                e.preventDefault();
                                                changeLanguage('uk');
                                            }}
                                        >
                                            Українська
                                        </a>
                                        <a 
                                            href="#" 
                                            className="header__dropdown-item"
                                            role="menuitem"  
                                            onClick={(e) => {
                                                e.preventDefault();
                                                changeLanguage('en');
                                            }}
                                        >
                                            English
                                        </a>
                                    </div>
                                )}
                            </li>
                            
                            <li>
                                <a 
                                    href="https://usaregeneration.churchcenter.com/giving"
                                    className="header__link"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {t('donate')}
                                </a>
                            </li>
                        </ul>
                    </nav>

                    
                    <div className="header__action">
                        <a 
                            href="https://usaregeneration.churchcenter.com/giving"
                            className="button button--header"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Пожертвувати"  
                        >
                            <svg 
                                className="button__icon" 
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

export default Header;