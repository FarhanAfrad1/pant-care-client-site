import React from 'react';
import {
    createBrowserRouter,
} from "react-router";
import Layout from '../Layout/Layout';
import Home from '../Pages/Home/Home';

const Routes = createBrowserRouter([
    {
        path: '/',
        element: <Layout></Layout>,
        children: [
            {
                index: true,
                path: '/home',
                element: <Home></Home>
            }
        ]
    }
])

export default Routes;