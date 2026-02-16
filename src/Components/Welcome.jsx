import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from './AuthContext';
import styles from '../css/Welcome.module.css';
import { Navigate, useNavigate } from 'react-router';
import { axiosInstance } from '../api/instance';
import { jwtDecode } from 'jwt-decode';




export default function Welcome() {


    const navigate = useNavigate();



    const { name, setName } = useContext(AuthContext);


    const logout = () => {
        localStorage.removeItem("token");
        alert("Logged out")
        navigate("/login");
    }

    const getProducts = () => {

        navigate("/dashboard");
    }


    const load = async () => {
        const res = await axiosInstance("/User/current");
        console.log(res.data);

        setName(res.data.name);
    }

    useEffect(() => {
        load();

    }, [])


    return (
        <>
            <div className={styles.welcome}>

                <div className={styles.msg}>
                    <h2>Welcome {name}</h2>


                    <button className={styles.Button} onClick={logout}>log out</button>
                    <button className={styles.Button} onClick={getProducts}>see products</button>
                </div>

            </div>  </>

    )
}
