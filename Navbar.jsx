import React from 'react';
import { Search } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
const Navbar = () => {

    const activeClass = ({ isActive }) =>
        isActive ? "text-orange-500 font-semibold" : "text-white hover:text-orange-400";

    const navLink = <>
        <li><NavLink end to="/" className={activeClass}>Blog</NavLink></li>
        <li><NavLink end to="/pre-order" className={activeClass}>Pre-order</NavLink></li>
        <li><NavLink end to="/offers" className={activeClass}>Offers</NavLink></li>
    </>

    return (
        <div className="navbar text-white bg-black shadow-sm">
            <div className="navbar-start">
                <Link to="/" className="flex items-center gap-2">
                    <h1 className="md:text-[1.3rem] font-bold"> Next<span className="text-orange-500">Shop</span> </h1>
                </Link>
            </div>

            <div className="navbar-center">
                <ul className="menu menu-horizontal px-1 text-white">   {navLink}  </ul>
            </div>

            <div className="navbar-end">
                <div className="flex gap-2">
                    {/* Search */}
                    <div className="form-control relative group">
                        <input
                            type="text"
                            placeholder="Search product..."
                            className="input bg-[#424242] focus:bg-white input-bordered pl-9 w-64 md:w-auto 
                                        rounded-[0.7rem] focus:pr-12 focus:outline-none focus:ring-2 
                                        focus:ring-orange-500 transition-all text-[#c9c9c9] focus:text-black 
                                        placeholder-gray-300 focus:placeholder-gray-600"
                        />

                        <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 focus:text-gray-800 group-focus:hidden" />
                        <button className="hidden group-focus:flex absolute right-2 top-1/2 transform -translate-y-1/2 bg-orange-500 rounded-full p-2 text-white"  >
                            <Search className="h-4 w-4" />
                        </button>
                    </div>

                    {/* Cart */}
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-circle ">
                            <div className="indicator">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 " fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                <span className="badge badge-sm indicator-item bg-orange-500 text-white">8</span>
                            </div>
                        </div>
                        <div tabIndex={0} className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow text-black">
                            <div className="card-body">
                                <span className="text-lg font-bold">8 Items</span>
                                <span className="text-info">Subtotal: $999</span>
                                <div className="card-actions">
                                    <button className="btn bg-orange-500 btn-block">View cart</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Profile */}
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn  btn-circle avatar">
                            <div className="w-10 rounded-full">
                                <img alt="Profile Image" src="https://i.ibb.co.com/RTyj1cSs/1559144-200.png" />
                            </div>
                        </div>
                        <ul tabIndex="-1" className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow text-black">
                            <li>
                                <a className="justify-between">
                                    Profile
                                    <span className="badge">New</span>
                                </a>
                            </li>
                            <li><a>Settings</a></li>
                            <li><a>Logout</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );

};

export default Navbar;
