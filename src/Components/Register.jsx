import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from '../css/Register.module.css';
import { axiosInstance } from '../api/instance';
import { AuthContext } from './AuthContext';

export default function Register() {

    const { name, setName, userName, setUserName, phone, setPhone } = useContext(AuthContext);
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const data = {
        "name": name,
        "email": userName,
        "phone": phone,
        "password": password
    };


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

    const loginpage = () => {
        navigate("/login");
    }


    return (
        <form onSubmit={handleSubmit}>
            <div className={styles.Box}>
                <div className={styles.Register}>
                    <h2>Register</h2>
                    <div className={styles.RegisterItems}>
                        <label htmlFor='name'>Name :</label>
                        <input name='name' id="name" type="text" value={name}
                            placeholder='Enter your name' onChange={(e) => setName(e.target.value)}></input>

                        <label htmlFor='email'>Email :</label>
                        <input name='email' id="email" type="text" value={userName}
                            placeholder='Enter your email' onChange={(e) => setUserName(e.target.value)}></input>

                        <label htmlFor='phone'>Phone :</label>
                        <input name='phone' id="phone" type="text" value={phone}
                            placeholder='Enter your phone no' onChange={(e) => setPhone(e.target.value)}></input>

                        <label htmlFor='password'>Password :</label>
                        <input name='password' id="password" type="password" value={password}
                            placeholder='Enter a password' onChange={(e) => setPassword(e.target.value)}></input>
                    </div>

                    <div className={styles.buttons}>
                        <button className={styles.signup} type="submit">Sign up</button>
                        <button type="button" className={styles.login} onClick={loginpage}>Login</button>

                    </div>
                </div>

            </div>
        </form>
    )
}
