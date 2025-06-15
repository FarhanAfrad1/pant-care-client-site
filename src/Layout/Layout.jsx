import React from 'react';
import Header from '../component/Header/Header';
import { Outlet } from 'react-router';
import Footer from '../component/Footer/Footer';

const Layout = () => {
    return (
        <div>
            <Header></Header>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Layout;