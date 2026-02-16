import React, { useContext, useEffect, useState } from 'react';
import styles from '../css/Product.module.css';
import axios from 'axios';
import { axiosInstance } from '../api/instance';
import { BoardContext } from './Dashboard';
import { Link } from 'react-router';
import { useParams } from 'react-router';


export default function Product() {

    const [data, setdata] = useState([]);

    const { productdata, setproductdata } = useContext(BoardContext);

    const { filterdata, setfilterdata } = useContext(BoardContext);




    const load = async () => {

        try {

            const res = await axiosInstance.get("/product/getallproducts");
            const product = res.data;

            setdata(product);
            setproductdata(product);
            setfilterdata(product);


        }
        catch (Exception) {
            console.log("Error")
        }

    }


    useEffect(() => {
        load();
        //  setdata(arraydata);

    }, [])






    return (

        <div className={styles.Layout}>
            {/* <h1 className={styles.heading}>Products</h1> */}

            <div className={styles.Box}>
                {
                    filterdata.map((product) => (

                        <div key={product.pid} className={styles.Productview}>


                            <div className={styles.Details}>

                                <Link to={`viewproduct/ ${product.pid}`}><div ><img src={product.img} className={styles.Img} /></div></Link>

                                <div className={styles.pname}><h2>{product.name}</h2></div>
                                <div className={styles.desc}>{product.product_desc}</div>

                            </div>




                        </div>




                    ))



                }







            </div>


        </div>


    )






}
