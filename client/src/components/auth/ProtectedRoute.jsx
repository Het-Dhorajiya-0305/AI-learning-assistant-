import React from 'react'
import AppLayout from '../layout/AppLayout';
import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRoute() {
    const isAuthenticated = true;
    const loading = false;

    if (loading) {
        return <div className="">Loading...</div>
    }
    return isAuthenticated ? (
        <AppLayout>
            <Outlet>

            </Outlet>
        </AppLayout>
    ) : (
        <Navigate to='/login' replace />
    )
}

export default ProtectedRoute