import React, { useContext, } from 'react';
import { AuthContext } from '../../Auth/AuthContext/AuthContext';

const Loading = ({ children }) => {
    const { user, loader, } = useContext(AuthContext);

    if (user && !loader) {
        return children
    }
    return <p>loading</p>
};

export default Loading;