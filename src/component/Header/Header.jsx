import React from 'react';
import { NavLink } from 'react-router';

const Header = () => {
    const link = <>
        <li><NavLink to='/' className='text-2xl'>Home</NavLink></li>
        <li><NavLink to='/explore-gardeners' className='text-2xl text-[#38170c]'>Explore Gardeners</NavLink></li>
        <li><NavLink to='/browse-tips' className='text-2xl text-[#38170c]'>Browse Tips</NavLink></li>
        <li><NavLink to='/share-a-garden-tip' className='text-2xl text-[#38170c]'>Share a Garden Tip</NavLink></li>
        <li><NavLink to='/my-tips' className='text-2xl text-[#38170c]'>My Tips</NavLink></li>
    </>
    return (
        <div className="navbar bg-[#E8F5E9] shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {link}
                    </ul>
                </div>
                <img src="./logo.png" alt="" className='w-52' />
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {link}
                </ul>
            </div>
            <div className="navbar-end">
                <NavLink to='/login'>
                    <button className='bg-[#FFC107] text-[#333333] px-7 py-2 rounded-lg text-xl font-semibold cursor-pointer active:scale-95 transition-all border-2 border-[#333333]'>Login</button>
                </NavLink>
            </div>
        </div>
    );
};

export default Header;