import React, { useState } from 'react';
import styles from '../css/Dashboard.module.css';
import Gallery from './Gallery';
import { Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Product from './Product';
import { createContext } from 'react';
import Footer from './Footer';
export const BoardContext = createContext();



export default function Dashboard() {

    const [productdata, setproductdata] = useState([]);
    const [filterdata, setfilterdata] = useState([]);

    return (

        <BoardContext.Provider value={{ productdata, setproductdata, filterdata, setfilterdata }}>
            <div className={styles.Dashboard}>

                <Navbar />
                <div>

                    <Outlet />


                </div>

                <Footer />






            </div>


        </BoardContext.Provider>



    )



}
