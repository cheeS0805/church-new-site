import React from 'react';
import './FooterBottomSection.scss';

const FooterBottomSection = () => {
    const currentYear = new Date().getFullYear();

    return (
        <div className="footer-bottom">
            <div className="footer-bottom__container">
                <p className="footer-bottom__copyright">
                    cmsmasters © {currentYear} / All Rights Reserved
                </p>
            </div>
        </div>
    );
};

export default FooterBottomSection;