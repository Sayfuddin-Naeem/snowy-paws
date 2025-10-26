import React from 'react';
import { Link } from 'react-router';
import logo from '../../assets/images/fabicon.webp';

function PageLogo({headingClass = ''}){
    return (
        <div className="flex flex-col sm:flex-row gap-3 items-center">
            <Link to={'/'}>
              <figure>
                <img src={logo} alt="Snowy Paws logo" className="w-10 lg:w-20 h-10 lg:h-20 cursor-pointer" />
              </figure>
            </Link>
            <Link to={'/'}>
              <h1 className={`font-bold font-quick-stand text-logo text-[0.8rem] sm:text-[2.2rem] lg:text-[3.2rem] cursor-pointer ${headingClass}`}> Snowy Paws</h1>
            </Link>
        </div>
    );
};

export default PageLogo;