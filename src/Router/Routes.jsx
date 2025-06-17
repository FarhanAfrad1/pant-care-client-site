import React from 'react';
import {
    createBrowserRouter,
} from "react-router";
import Layout from '../Layout/Layout';
import Home from '../Pages/Home/Home';
import LogIn from '../Pages/LogIn/LogIn';
import SignUp from '../Pages/SignUp/SignUp';
import PrivateRoute from '../PrivateRoute/PrivateRoute';
import ShareGardenTip from '../Pages/ShareGardenTip/ShareGardenTip';
import MyTips from '../Pages/MyTips/MyTips'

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
    },
    {
        path: '/share-a-garden-tip',
        element: <PrivateRoute>
            <ShareGardenTip></ShareGardenTip>
        </PrivateRoute>
    },
    {
        path: '/my-tips',
        element: <PrivateRoute>
            <MyTips></MyTips>
        </PrivateRoute>
    },
])

export default Routes;