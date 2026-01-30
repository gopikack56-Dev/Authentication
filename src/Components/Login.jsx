import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Login.module.css';

export default function Login() {



    return (
        <div className={styles.Login}>
            <div className={styles.Box}>
                <div>
                    <h1>Login</h1>
                </div>
                <div className={styles.loginitems}>
                    <label>Name : </label>
                    <input type="text"></input>

                    <label>Email : </label>
                    <input type="text"></input>
                    <br />


                </div>
                <div className={styles.buttons}>
                    <button className={styles.login}>Login</button>
                    <button className={styles.signup}><Link to="/register" className={styles.link}>Register</Link></button>
                </div>


            </div>

        </div>

    )
}
