import React from "react";
import logo from "../../assets/logo.png";
import { Link, NavLink } from "react-router";
import "./Navbar.css";
import { FaGithub } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="bg-base-100 shadow-sm">
      <div className="navbar mx-auto max-w-7xl">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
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
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink to={"/"} className="mx-2">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to={"/apps"} className="mx-2">
                  Apps
                </NavLink>
              </li>
              <li>
                <NavLink to={"/installation"} className="mx-2">
                  Installation
                </NavLink>
              </li>
            </ul>
          </div>
          <Link to={"/"} className="flex items-center justify-between text-xl">
            <img src={logo} alt="logo" className="w-10" />
            HERO.IO
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu-horizontal px-1">
            <li>
              <NavLink to={"/"} className="mx-2">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to={"/apps"} className="mx-2">
                Apps
              </NavLink>
            </li>
            <li>
              <NavLink to={"/installation"} className="mx-2">
                Installation
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <Link
            to={"https://github.com/whahidul12"}
            className="btn bg-[linear-gradient(150deg,#632EE3_0%,#9F62F2_70%)] text-white"
          >
            <FaGithub /> Contribute
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
