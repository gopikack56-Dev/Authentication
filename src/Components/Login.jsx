import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Login.module.css';
import axios from 'axios';


export default function Login() {

    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');

    const data = {
        "email": userName,
        "password": password
    }
    console.log(data);

    const handlesubmit = (e) => {
        e.preventDefault();
        const res = axios.post("http://localhost:5194/api/Login/Authenticate", data).
            then((response) => alert("Loggied in")).
            catch((err) => alert("Error loggin"))

    }






    return (
        <form onSubmit={handlesubmit}>
            <div className={styles.Login}>
                <div className={styles.Box}>
                    <div>
                        <h1>Login</h1>
                    </div>
                    <div className={styles.loginitems}>
                        <label htmlFor='username'>UserName : </label>
                        <input type="text" id='username' value={userName} onChange={(e) => {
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
