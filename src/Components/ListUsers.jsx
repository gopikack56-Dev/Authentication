import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import axios from 'axios';
import styles from './ListUsers.module.css';
export default function ListUsers() {


    const { token, setToken } = useContext(AuthContext);
    const [data, setData] = useState([]);

    useEffect(() => {

        setToken(localStorage.getItem("token"));

    }, [])

    useEffect(() => {
        const res = axios.get("http://localhost:5194/User/all",
            {
                headers: { Authorization: `Bearer ${token}` }
            }

        ).then((res) => {
            console.log(res.data);
            setData(res.data);

        })
            .catch((err) => { console.error("Error Found") })
    }, [token]);



    return (
        <>
            <div className={styles.listUsers}>
                <div className={styles.head}>
                    <h1>List</h1>
                </div>

                <table className={styles.tablelay}>
                    <tbody>

                        {data.map((p) => (

                            <tr >
                                <td className={styles.col}>{p.name}</td>
                                <td>{p.email}</td>
                                <td>{p.phone}</td>

                            </tr>


                        ))}





                    </tbody>



                </table>



            </div>






        </>

    )
}
