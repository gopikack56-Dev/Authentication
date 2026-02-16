import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import styles from '../css/ListUsers.module.css';
import { axiosInstance } from '../api/instance';


export default function ListUsers() {



    const [data, setData] = useState([]);

    const load = async () => {
        try {
            const res = await axiosInstance.get("/User/all");
            setData(res.data);
        }
        catch (Execption) {
            alert("This action is only for admin");
        }


    }

    useEffect(() => {
        load();
    }, [])


    return (
        <>
            <div className={styles.listusers}>

                <div className={styles.head}>
                    <h1>List</h1>
                </div>


                <div>
                    <table className={styles.tablelay}>
                        <tbody>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                            </tr>

                            {data.map((p) => (

                                <tr >
                                    <td>{p.name}</td>
                                    <td>{p.email}</td>
                                    <td>{p.phone}</td>

                                </tr>
                            ))}

                        </tbody>
                    </table>

                </div>



            </div>


        </>

    )
}
