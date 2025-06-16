import React from 'react';
import {
    createBrowserRouter,
} from "react-router";
import Layout from '../Layout/Layout';
import Home from '../Pages/Home/Home';
import LogIn from '../Pages/LogIn/LogIn';
import SignUp from '../Pages/SignUp/SignUp';

const Routes = createBrowserRouter([
    {
        path: '/',
        element: <Layout></Layout>,
        children: [
            {
                index: true,
                path: '/',
                element: <Home></Home>
            }
        ]
    },
    {
        path: '/login',
        element: <LogIn></LogIn>
    },
    {
        path: '/signup',
        element: <SignUp></SignUp>
    }
])

export default Routes;