import React, { useContext, useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../../Auth/AuthContext/AuthContext';
import Swal from 'sweetalert2';
import Loading from '../../Utility/Loading/Loading';
import { FaMoon, FaSun } from 'react-icons/fa';

const Header = () => {
    const { user, logout, loader } = useContext(AuthContext);
    const [userPhoto, setUserPhoto] = useState(user?.photoURL);
    useEffect(() => {
        setUserPhoto(user?.photoURL);
    }, [user])

    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        // Read from data-theme if present, else localStorage, else 'light'
        const initialTheme = document.documentElement.getAttribute('data-theme') || savedTheme || 'light';
        return initialTheme;
    })
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]); // Re-run whenever 'theme' state changes
    const handleThemeToggle = () => {
        setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'));
        console.log(theme);
    };

    // const navigate = useNavigate();
    const handleLogout = () => {
        logout()
            .then(() => {
                Swal.fire({
                    title: "You are logged out",
                    icon: "success",
                    draggable: true
                })
                // navigate('/')
            })
    }
    const link = <>
        <li><NavLink to='/' className='text-2xl'>Home</NavLink></li>
        <li><NavLink to='/explore-gardeners' className='text-2xl text-text-navbar-link'>Explore Gardeners</NavLink></li>
        <li><NavLink to='/browse-tips' className='text-2xl text-text-navbar-link'>Browse Tips</NavLink></li>
        <li><NavLink to='/share-a-garden-tip' className='text-2xl text-text-navbar-link'>Share a Garden Tip</NavLink></li>
        <li><NavLink to='/my-tips' className='text-2xl text-text-navbar-link'>My Tips</NavLink></li>
    </>

    return (
        <div className="navbar bg-component-bg shadow-sm border-b-[#666666] border-b-2">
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
                <img src="/logo.png" alt="" className='w-52' />
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {link}
                </ul>
            </div>
            <div className="navbar-end">
                <button
                    onClick={handleThemeToggle}
                    className="btn btn-ghost btn-circle text-text-default hover:bg-light-bg-primary dark:hover:bg-dark-component-bg mr-2 transition-colors duration-300"
                    aria-label="Toggle dark mode"
                >
                    {theme === 'dark' ? <FaSun size={24} /> : <FaMoon size={24} />}
                </button>
                {
                    (user && !loader) ?
                        <div className="dropdown dropdown-end">
                            <div className="tooltip" data-tip={user.displayName}>
                                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar w-14">
                                    <div className="w-full rounded-full">
                                        <Loading>
                                            <img
                                                alt="Tailwind CSS Navbar component"
                                                src={`${userPhoto
                                                    ? userPhoto : "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}`} className='' />
                                        </Loading>
                                    </div>
                                </div>
                            </div>
                            <ul
                                tabIndex={0}
                                className="dropdown-content rounded-box z-1 mt-3 w-40 p-2 shadow">
                                <li className='bg-button-main-bg text-text-default px-7 py-1.5 rounded-lg text-lg font-semibold cursor-pointer active:scale-95 transition-all border-2 border-text-default' onClick={handleLogout}><a>Logout</a></li>
                            </ul>
                        </div>


                        : <NavLink to='/login'>
                            <button className='bg-button-main-bg text-text-default px-7 py-2 rounded-lg text-xl font-semibold cursor-pointer active:scale-95 transition-all border-2 border-text-default'>Login</button>
                        </NavLink>
                }

            </div>
        </div>
    );
};

export default Header;