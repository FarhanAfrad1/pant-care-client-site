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
import BrowseTips from '../Pages/BrowseTips/BrowseTips';
import TipDetails from '../Pages/TipDetails/TipDetails';
import UpdateTip from '../Pages/MyTips/UpdateTip';
import ExploreGardeners from '../Pages/ExploreGardeners/ExploreGardeners';
import ErrorPage from '../ErrorPage/ErrorPage';

const Routes = createBrowserRouter([
    {
        path: '/',
        element: <Layout></Layout>,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                path: '/',
                loader: () => fetch('https://plant-care-server-sable.vercel.app/trendingtips'),
                element: <Home></Home>
            },
            {
                path: '/explore-gardeners',
                element: <ExploreGardeners></ExploreGardeners>
            },
            {
                path: '/browse-tips',
                loader: () => fetch('https://plant-care-server-sable.vercel.app/public-tips'),
                element: <BrowseTips></BrowseTips>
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
        path: '/tipDetails/:id',
        loader: ({ params }) => fetch(`https://plant-care-server-sable.vercel.app/tips/${params.id}`),
        element: <PrivateRoute>

            <TipDetails></TipDetails>
        </PrivateRoute>
    },
    {
        path: '/update/:id',
        loader: ({ params }) => fetch(`https://plant-care-server-sable.vercel.app/tips/${params.id}`),
        element: <PrivateRoute>

            <UpdateTip></UpdateTip>
        </PrivateRoute>
    }


])

export default Routes;