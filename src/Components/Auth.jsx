import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Login from './Login';
import Register from './Register';
import { AuthProvider } from './AuthContext';
import Welcome from './Welcome';
import ListUsers from './ListUsers';

export default function Auth() {
    return (

        <div>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/welcome" element={<Welcome />} />
                    <Route path="/all" element={<ListUsers />} />
                </Routes>

            </AuthProvider>



        </div>
    )
}
