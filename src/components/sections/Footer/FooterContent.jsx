import React from 'react';
import { FaXTwitter, FaFacebookF, FaEnvelope, FaLinkedinIn } from 'react-icons/fa6'; 
import PageLogo from '../../shared/PageLogo';

function FooterContent() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 2xl:gap-20 text-center lg:text-left  max-w-19/20">
            <div className="flex flex-col items-center lg:items-start gap-4 lg:col-span-2">
                <PageLogo headingClass={'text-neutral-content text-[2.2rem]'} />
                <p className="text-neutral-content opacity-80 text-center lg:text-left mt-2 leading-relaxed">
                    SnowyPaws is your trusted companion for ensuring your furry friends stay warm, safe, and loved throughout the winter season. Discover the best local pet care, cozy accessories, and expert advice, all designed with their comfort in mind.
                </p>
            </div>

            <FooterLink 
                heading={"Our Services"} 
                content={["Winter Grooming", "Coat Fitting", "Paw Protection", "Pet Sitting", "Vet Consults"]}
            />

            <FooterLink 
                heading={"Paw Resources"} 
                content={["Winter Safety Tips", "Nutrition Guides", "Behavioral Advice", "FAQ", "Blog"]}
            />

            <FooterLink 
                heading={"Company"} 
                content={["About Us", "Contact Us", "Careers", "Privacy Policy", "Terms of Service"]}
            />

            <SocialIcon />
        </div>
    );
}

function FooterLink({ heading, content }) {
    return (
        <ul className="flex flex-col gap-3">
            <h3 className="font-bold text-neutral-content text-[1.8rem] md:text-[2rem] mb-3 font-quick-stand">{heading}</h3>
            {content.map((elem, indx) => (
                <li key={indx + 1}>
                    <a href="#" className="text-neutral-content opacity-70 hover:text-primary transition-colors duration-200">
                        {elem}
                    </a>
                </li>
            ))}
        </ul>
    );
}

function SocialIcon() {
    const socialItems = [
        { icon: <FaXTwitter />, text: "@SnowyPawsCare" },
        { icon: <FaLinkedinIn />, text: "SnowyPaws Official" },
        { icon: <FaFacebookF />, text: "SnowyPaws Community" },
        { icon: <FaEnvelope />, text: "hello@snowypaws.com", isEmail: true }
    ];

    return (
        <ul className="flex flex-col gap-3 mx-auto sm:mx-0">
            <h3 className="font-bold text-neutral-content text-[1.8rem] md:text-[2rem] mb-3">Stay Connected</h3>
            {socialItems.map((item, indx) => (
                <li key={indx + 1} className="flex items-center gap-4">
                    <CircularIcon icon={item.icon} text={item.text} isEmail={item.isEmail} />
                </li>
            ))}
        </ul>
    );
}

function CircularIcon({ icon, text, isEmail = false }) {
    return (
        <>
            <a 
                href={isEmail ? `mailto:${text}` : "#"} 
                target={isEmail ? "_self" : "_blank"} 
                rel="noopener noreferrer"
                className="btn btn-circle btn-ghost bg-base-100 text-neutral hover:bg-base-200"
            >
                {icon}
            </a>
            <p className="text-neutral-content opacity-70">{text}</p>
        </>
    );
}

export default FooterContent;