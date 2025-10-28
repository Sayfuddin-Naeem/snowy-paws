import React from 'react';
import { FiUserPlus } from "react-icons/fi";
import { CiLogin } from "react-icons/ci";
import NavMenu from './NavMenu';
import PageLogo from '../../shared/PageLogo';
import { NavLink } from 'react-router';

function Navbar() {
    
    const isLoggedIn = false;

    return (
        <div className="navbar bg-base-100 shadow-sm px-5 lg:px-30 py-10 fixed z-10 top-0">
            {/* Navbar Start - Logo and Mobile Menu */}
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content flex flex-col items-start gap-4 bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow-lg">
                        <NavMenu />
                    </ul>
                </div>
                <PageLogo headingClass={'text-logo text-[0.8rem]'} />
            </div>

            {/* Navbar Center - Desktop Menu */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-8">
                    <NavMenu />
                </ul>
            </div>

            {/* Navbar End - Avatar or login / register */}
            <div className="navbar-end gap-2 ">
                {isLoggedIn ? (
                    <>
                        {/* Placeholder for user avatar - replace with actual user data */}
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                <div className="w-10 rounded-full">
                                    <img alt="User Avatar" src="https://daisyui.com/images/stock/photo-1534528736684-fd5867f04117.jpg" /> {/* Replace with user.photoURL */}
                                </div>
                            </div>
                            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow-lg">
                                <li>
                                    <a className="justify-between">
                                        Profile {/* Replace with user.displayName */}
                                        <span className="badge">New</span>
                                    </a>
                                </li>
                                <li><a /* onClick={logout} */>Logout</a></li> 
                            </ul>
                        </div>
                    </>
                ) : (
                    // Login / Register
                    <>
                        <NavLink to='/register' className={({isActive}) => 
                              `nav-link btn btn-lg  lg:btn-xl border-[0.15rem] border-base-300 shadow-sm shadow-base-200 hover:bg-purple-100 hover:text-purple-500  ${isActive ? "text-purple-500 bg-purple-100 font-bold" : "text-base-content"}`
                            }>
                            <FiUserPlus size={18} /> Register
                        </NavLink>
                        <NavLink to='/login' className={({isActive}) => 
                              `nav-link btn btn-lg lg:btn-xl border-[0.15rem] border-base-300 shadow-sm shadow-base-200 hover:bg-purple-100 hover:text-purple-500  ${isActive ? "text-purple-500 bg-purple-100 font-bold" : "text-base-content"}`
                            }>
                            <CiLogin size={18} /> Login
                        </NavLink>
                    </>
                )}
            </div>
        </div>
    );
}

export default Navbar;