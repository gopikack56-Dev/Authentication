import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Register.module.css';
import axios from 'axios';

export default function Register() {

    const [name, setname] = useState('');
    const [email, setemail] = useState('');
    const [phone, setphone] = useState('');
    const [password, setpassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            name, email, phone, password
        }
        console.log(data);

        const res = axios.post("http://localhost:5194/User/Register", data).
            then((response) => {
                console.log("Data saved");
                alert("Sign up");
            })
            .catch(
                (err) => { console.error("Error") }

            )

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
