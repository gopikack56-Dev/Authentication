import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Login from './Login';
import Register from './Register';
import { AuthProvider } from './AuthContext';
import Product from './Product';
import Welcome from './Welcome';
import ListUsers from './ListUsers';
import Gallery from './Gallery';
import Dashboard from './Dashboard';
import Search from './Search';
import ViewProduct from './ViewProduct';
import { useParams } from 'react-router-dom';
import Cart from './Cart';

export default function Auth() {
    return (

        <div style={{ margin: "0px", padding: "0px" }}>
            <AuthProvider>
                <Routes>

                    <Route path="/welcome" element={<Welcome />} />


                    <Route path="" element={<Dashboard />} >

                        <Route path="gallery" element={<Gallery />} />
                        <Route path="" element={<Product />} />
                        <Route path="search" element={<Search />} />
                        <Route path="login" element={<Login />} />
                        <Route path="register" element={<Register />} />
                        <Route path="listusers" element={<ListUsers />} />
                        <Route path="viewproduct/:id" element={<ViewProduct />} />
                        <Route path="cart" element={<Cart />} />

                        {/* <Route path="" element={<Cart />} /> */}
                    </Route>



                </Routes>





            </AuthProvider>



        </div >
    )
}
