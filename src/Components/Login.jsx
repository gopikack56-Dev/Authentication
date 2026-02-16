import React, { useContext, useState } from 'react'
import styles from '../css/Login.module.css';
import { AuthContext } from './AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { axiosInstance } from '../api/instance';


export default function Login() {

    const { userName, setUserName } = useContext(AuthContext);
    const { role, setRole } = useContext(AuthContext);
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const registerpage = (e) => {
        navigate("/register");
    }

    const data = {
        "email": userName,
        "password": password
    }

    const logindata = async () => {

        try {
            const res = await axiosInstance.post("/Login/Authenticate", data);
            if (!res.data) {
                alert("Invalid Login Credentials");
                return;
            }
            console.log(res.data);
            localStorage.setItem("token", res.data.token);

            if (res.data.role === 'admin') {
                navigate("/");
                setRole("admin");
            }
            else {
                navigate("/")
                setRole("user");
            }



        }
        catch (error) {
            alert("Invalid Login Credentials");
        }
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
                        <h1>LOG IN</h1>
                    </div>
                    <div className={styles.loginitems}>
                        <label htmlFor='userName'>UserName : </label>
                        <div className={styles.input1}>
                            <input type="text" id='userName' placeholder="Enter your username " value={userName} onChange={(e) => {
                                setUserName(e.target.value)
                            }}></input>

                        </div>


                        <label htmlFor='password'> Password : </label>
                        <div className={styles.input2}>
                            <input type="password" id='password' placeholder='Enter password' value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value)
                                }}
                            ></input>
                        </div>

                        <br />
                    </div>
                    <div className={styles.buttons}>
                        <button type="submit" className={styles.login}>LOG IN</button>
                        <p>Not have an account ? </p> <Link to="/register">Sign Up</Link>

                    </div>
                </div>
            </div>
        </form>
    )
}
