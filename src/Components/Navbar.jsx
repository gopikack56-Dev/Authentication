import React, { useContext } from 'react'
import { Link } from 'react-router-dom';
import styles from '../css/Navbar.module.css';
import { faUser } from '@fortawesome/free-regular-svg-icons';
import { faBagShopping } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Search from './Search';
import { faShopify } from '@fortawesome/free-brands-svg-icons';
import { AuthContext } from './AuthContext';



export default function Navbar() {

    const { role, userole } = useContext(AuthContext);

    return (


        <>


            <div className={styles.header}>
                <div className={styles.logo}><FontAwesomeIcon icon={faShopify} size='2xl' /></div>
                <div className={styles.search}><Search /></div>

                <div className={styles.nav}>
                    <ul>


                        <li><Link to="">Home</Link></li>
                        {/* <li> <Link to="gallery">Mobile</Link></li> */}

                        <div className={styles.dropdown}>
                            <li> <FontAwesomeIcon icon={faUser} size='lg' /></li>
                            <div className={styles.drop}>
                                <Link to="login">Login</Link>
                                <Link to="register">Sign Up</Link>
                                {
                                    role === "admin" ? <Link to="listusers">See users</Link> : ""
                                }

                            </div>
                        </div>



                        <li><Link to="cart"><FontAwesomeIcon icon={faBagShopping} size='xl' /></Link></li>





                    </ul>

                </div>



            </div>






        </>




    )
}
