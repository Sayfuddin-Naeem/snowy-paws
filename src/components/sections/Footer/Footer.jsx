// Footer.jsx
import React from 'react';
import { FaCopyright } from 'react-icons/fa';
import FooterContent from './FooterContent';

function Footer() {
    const year = new Date().getFullYear();
    return (
        <div className="bg-neutral text-neutral-content px-4 py-8 md:px-12 md:py-16 lg:px-29 lg:py-20 w-full relative">
            <FooterContent />
            <hr className="my-8 md:my-12 border-neutral-content opacity-25" /> 
            <div className="text-center flex items-center justify-center gap-2 text-[1.4rem] md:text-[1.6rem]">
                <FaCopyright />
                {year} SnowyPaws - Care, Comfort, & Coziness. All rights reserved.
            </div>
        </div>
    );
}

export default Footer;