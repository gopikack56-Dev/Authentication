import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from './AuthContext';
import axios from 'axios';
import styles from '../css/Welcome.module.css';
import { Navigate, useNavigate } from 'react-router';
import { axiosInstance } from '../api/instance';




export default function Welcome() {

    const navigate = useNavigate();

    const { token, setToken } = useContext(AuthContext);
    const [message, setmessage] = useState("");

    const HandleChange = (e) => {
        navigate("/all");

    }
    const logout = () => {
        localStorage.removeItem("token");
        alert("Logged out")
        navigate("/login");
    }

    const load = async () => {
        const res = await axiosInstance("/User/Data");
        setmessage(res.data);
    }

    useEffect(() => {
        load();

    }, [])





    return (
        <>
            <div className={styles.welcome}>

                <div className={styles.msg}>
                    <h2>Welcome</h2>
                    <h3>message :{message}</h3>

                    <button className={styles.Button} onClick={HandleChange}>See Users</button>
                    <button className={styles.Button} onClick={logout}>log out</button>
                </div>


            </div>

        </>

    )
}
