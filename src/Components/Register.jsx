import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Register.module.css';

export default function Register() {





    return (
        <div className={styles.Box}>

            <div className={styles.Register}>
                <h2>Register</h2>
                <div className={styles.RegisterItems}>

                    <label>Name :</label>
                    <input type="text" value={ }></input>

                    <label>Email :</label>
                    <input type="text"></input>

                    <label>Phone :</label>
                    <input type="text"></input>

                    <label>Password :</label>
                    <input type="text"></input>
                </div>

                <div className={styles.buttons}>
                    <button className={styles.signup}>Sign up</button>
                    <button className={styles.login}><Link to="/login" className={styles.link}>Login</Link></button>

                </div>



            </div>





        </div>
    )
}
