import React from "react";
import { FiUserPlus } from "react-icons/fi";
import { CiLogin, CiLogout } from "react-icons/ci";
import NavMenu from "./NavMenu";
import PageLogo from "../../shared/PageLogo";
import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../../../context/AuthProvider";
import { toastError, toastSuccess } from "../../../utils/toastServices";

function Navbar() {
  const { user, setUser, logOut } = useAuth();
  const isLoggedIn = user ? true : false;
  const navigate = useNavigate();

  const handleLogOut = () => {
    try {
      setTimeout(() => {
        setUser(null);
        logOut();
        toastSuccess("Logged out successfully");
        navigate("/login");
      }, 400);
    } catch {
      // console.error(err);
      toastError("Logout failed");
    }
  };

  return (
    <div className="navbar bg-base-100 shadow-sm px-5 lg:px-30 py-10 fixed z-10 top-0">
      {/* Navbar Start - Logo and Mobile Menu */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content flex flex-col items-start gap-4 bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow-lg"
          >
            <NavMenu />
          </ul>
        </div>
        <PageLogo headingClass={"text-logo text-[0.8rem]"} />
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
            <div className="dropdown dropdown-center dropdown-hover mt-2">
              <div
                tabIndex={0}
                role="button"
                className="btn w-22 h-22 btn-ghost btn-circle avatar"
              >
                <div className="avatar ring-2 ring-primary ring-offset-base-100 ring-offset-2 rounded-full">
                  <div className="w-full rounded-full">
                    <img
                      alt={`${user.displayName}'s photo`}
                      src={user.photoURL}
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-neutral text-neutral-content rounded-box z-1 mt-3 w-52 p-2 shadow-lg"
              >
                <li>
                  <a className="text-center text-[1.4rem] font-semibold font-quick-stand">
                    {user.displayName}
                  </a>
                </li>
              </ul>
            </div>
            <a
              onClick={handleLogOut}
              className="ml-4 nav-link btn btn-lg  lg:btn-xl border-[0.15rem] border-base-300 shadow-sm shadow-base-200 text-base-content hover:bg-purple-100 hover:text-purple-500"
            >
              <CiLogout size={18} />
              Logout
            </a>
          </>
        ) : (
          // Login / Register
          <>
            <NavLink
              to="/register"
              className={({ isActive }) =>
                `nav-link btn btn-lg  lg:btn-xl border-[0.15rem] border-base-300 shadow-sm shadow-base-200 hover:bg-purple-100 hover:text-purple-500  ${
                  isActive
                    ? "text-purple-500 bg-purple-100 font-bold"
                    : "text-base-content"
                }`
              }
            >
              <FiUserPlus size={18} /> Register
            </NavLink>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `nav-link btn btn-lg lg:btn-xl border-[0.15rem] border-base-300 shadow-sm shadow-base-200 hover:bg-purple-100 hover:text-purple-500  ${
                  isActive
                    ? "text-purple-500 bg-purple-100 font-bold"
                    : "text-base-content"
                }`
              }
            >
              <CiLogin size={18} /> Login
            </NavLink>
          </>
        )}
      </div>
    </div>
  );
}

export default Navbar;
