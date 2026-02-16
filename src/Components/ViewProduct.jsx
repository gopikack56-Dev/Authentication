import React, { useEffect, useState } from 'react';
import styles from '../css/ViewProduct.module.css';
import { useParams } from 'react-router';
import { axiosInstance } from '../api/instance';

export default function ViewProduct() {


    let { id } = useParams();

    const [product, setproduct] = useState("");

    const load = async () => {

        const res = await axiosInstance.get(`/product/getbyid/${id}`);
        const data = res.data;
        setproduct(data);
        console.log(data);


    }




    useEffect(() => {

        load();

    }, [])





    return (


        <div className={styles.productpage}>

            <div >
                <img src={product.img} className={styles.img}></img>

            </div>

            <div className={styles.action}>

                <div className={styles.detail}>

                    <div><h2>{product.name}</h2></div>
                    <div> <h3>{product.product_desc}</h3></div>



                </div>
                <div className={styles.buy}>
                    <div>  <button className={styles.button1}>ONLY {product.available_no} Left!</button>  </div>

                    <div> <button className={styles.button2}>Add to cart</button></div>

                </div>

            </div>



        </div>





    )
}
