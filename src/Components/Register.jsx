import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from '../css/Register.module.css';
import axios from 'axios';
import { axiosInstance } from '../api/instance';

export default function Register() {

    const [name, setname] = useState('');
    const [email, setemail] = useState('');
    const [phone, setphone] = useState('');
    const [password, setpassword] = useState('');

    const data = { name, email, phone, password };


    const handleSubmit = (e) => {
        e.preventDefault();
        try {
            const res = axiosInstance.post("/User/register", data);
            console.log(res.data);
            alert("Registered");
        }
        catch (error) {
            alert(error);
        }


    }






    return (
        <form onSubmit={handleSubmit}>
            <div className={styles.Box}>

                <div className={styles.Register}>
                    <h2>Register</h2>
                    <div className={styles.RegisterItems}>
                        <label htmlFor='name'>Name :</label>
                        <input name='name' id="name" type="text" value={name}
                            placeholder='Enter your name' onChange={(e) => setname(e.target.value)}></input>

                        <label htmlFor='email'>Email :</label>
                        <input name='email' id="email" type="text" value={email}
                            placeholder='Enter your email' onChange={(e) => setemail(e.target.value)}></input>

                        <label htmlFor='phone'>Phone :</label>
                        <input name='phone' id="phone" type="text" value={phone}
                            placeholder='Enter your phone no' onChange={(e) => setphone(e.target.value)}></input>

                        <label htmlFor='password'>Password :</label>
                        <input name='password' id="password" type="text" value={password}
                            placeholder='Enter a password' onChange={(e) => setpassword(e.target.value)}></input>
                    </div>

                    <div className={styles.buttons}>
                        <button className={styles.signup} type="submit">Sign up</button>
                        <button className={styles.login}><Link to="/login" className={styles.link}>Login</Link></button>

                    </div>



                </div>





            </div>
        </form>
    )
}
