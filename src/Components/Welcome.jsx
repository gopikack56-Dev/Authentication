import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from './AuthContext';
import axios from 'axios';
import styles from './Welcome.module.css';
import { Navigate, useNavigate } from 'react-router';



export default function Welcome() {

    const navigate = useNavigate();

    const { token, setToken } = useContext(AuthContext);

    const [message, setmessage] = useState("");
    const HandleChange = (e) => {
        navigate("/all");

    }

    useEffect(() => {

        setToken(localStorage.getItem("token"));
    }, [])

    useEffect(() => {


        const res = axios.get('http://localhost:5194/User/Data',
            { headers: { Authorization: `Bearer ${token}` } }
        ).
            then((res) => {
                console.log(res.data);
                setmessage(res.data);


            }).catch((err) => { console.log("Err") })


    }, [token])



    return (
        <>
            <div className={styles.welcome}>

                <div className={styles.msg}>
                    <h2>Welcome</h2>
                    <h3>message :{message}</h3>

                    <button className={styles.Button} onClick={HandleChange}>See Users</button>
                </div>


            </div>

        </>

    )
}
