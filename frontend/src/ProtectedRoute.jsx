import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('adminToken');

    return token ? children : <Navigate to="/yiVHqSLPA5z4bWJ" replace />;
};

export default ProtectedRoute;
