import React, { use } from 'react';
import { AuthContext } from '../Auth/AuthContext/AuthContext';
import { Navigate } from 'react-router';

const PrivateRoute = ({ children }) => {
    const { user, loader } = use(AuthContext);
    if (loader) {
        return <p>Loading</p>
    }
    if (!loader && user) {
        return children
    }
    return <Navigate to='/login'></Navigate>
};

export default PrivateRoute;