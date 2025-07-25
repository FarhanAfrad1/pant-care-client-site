import React from 'react';
import Header from '../component/Header/Header';
import { Outlet } from 'react-router';
import Footer from '../component/Footer/Footer';

const Layout = () => {
    return (
        <div>
            <Header></Header>
            <div className='px-2 lg:px-0'>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Layout;