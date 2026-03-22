import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../Context/authContext';
import { Loading } from '../Loading/Loading';

export const PrivateRoute = ({ to, children }) => {
    const { isLogged, loading } = useContext(AuthContext);
    if (loading) return <Loading fullPage />;
    return isLogged ? children : <Navigate to={to} replace />;
};
