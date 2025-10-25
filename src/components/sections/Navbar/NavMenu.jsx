/* eslint-disable no-unused-vars */
import React from "react";
import { NavLink } from "react-router"; 
// Icons 
import { IoHomeOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { PiHandHeart } from "react-icons/pi";


function NavMenu() {
    const menuItems = [
        { Icon: IoHomeOutline, text: "Home", path: "/" },
        { Icon: PiHandHeart, text: "Services", path: "/services" },
        { Icon: CgProfile, text: "My Profile", path: "/profile" },
    ];

    return (
        <>
            {/* // eslint-disable-next-line no-unused-vars, no-unused-vars */}
            {menuItems.map(({ Icon, text, path }, index) => {
                return (
                    <li key={index}>
                        <NavLink
                            to={path}
                            className={({isActive}) => 
                              `nav-link hover:bg-purple-100 hover:text-purple-500  ${isActive ? "text-purple-500 bg-purple-100 font-bold" : "text-base-content"}`
                            } 
                        >
                            <Icon
                                size={22}
                                color={({isActive}) => isActive ? 'var(--pc)' : 'var(--bc)'}
                            />
                            {text}
                        </NavLink>
                    </li>
                );
            })}
        </>
    );
}

export default NavMenu;