import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import axios from 'axios';
import styles from '../css/ListUsers.module.css';
import { axiosInstance } from '../api/instance';


export default function ListUsers() {


    const { token, setToken } = useContext(AuthContext);
    const [data, setData] = useState([]);

    const load = async () => {
        const res = await axiosInstance.get("/User/all");
        setData(res.data);
    }

    useEffect(() => {
        load();
    }, [])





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
