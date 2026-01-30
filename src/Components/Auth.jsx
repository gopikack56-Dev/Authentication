import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Login from './Login';
import Register from './Register';

export default function Auth() {
    return (

        <div>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Routes>


        </div>
    )
}
