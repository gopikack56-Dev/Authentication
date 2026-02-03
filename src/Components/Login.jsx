import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import styles from '../css/Login.module.css';
import axios from 'axios';
import { AuthContext } from './AuthContext';
import { useNavigate } from 'react-router-dom';
import { axiosInstance } from '../api/instance';


export default function Login() {

    const { userName, setUserName, password, setPassword, token, setToken } = useContext(AuthContext);
    const navigate = useNavigate();

    const data = {
        "email": userName,
        "password": password
    }
    console.log(data);

    const logindata = async () => {

        const res = await axiosInstance.post("/Login/Authenticate", data);
        console.log(res.data);
        localStorage.setItem("token", res.data);
        setToken(res.data);
        navigate("/welcome");
    }


    const handlesubmit = (e) => {
        e.preventDefault();
        logindata();

    }


    return (
        <form onSubmit={handlesubmit}>
            <div className={styles.Login}>
                <div className={styles.Box}>
                    <div>
                        <h1>Login</h1>
                    </div>
                    <div className={styles.loginitems}>
                        <label htmlFor='userName'>UserName : </label>
                        <input type="text" id='userName' value={userName} onChange={(e) => {
                            setUserName(e.target.value)
                        }}></input>

                        <label htmlFor='password'> Password : </label>
                        <input type="text" id='password' value={password}
                            onChange={(e) => {
                                setPassword(e.target.value)
                            }}
                        ></input>
                        <br />


                    </div>
                    <div className={styles.buttons}>
                        <button type="submit" className={styles.login}>Login</button>
                        <button className={styles.signup}><Link to="/register" className={styles.link}>Register</Link></button>
                    </div>


                </div>

            </div>
        </form>

    )
}
