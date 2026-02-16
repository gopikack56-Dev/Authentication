import { useContext, useEffect, useState } from "react";
import { BoardContext } from './Dashboard';
import styles from '../css/Search.module.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSistrix } from "@fortawesome/free-brands-svg-icons";


export default function Search() {

    const { productdata, setproductdata } = useContext(BoardContext);
    const [searchtext, setsearchtext] = useState("");
    const { filterdata, setfilterdata } = useContext(BoardContext);

    const getdata = (e) => {
        console.log(e.target.value);
        setsearchtext(e.target.value);

    }

    const load = () => {

        let fdata = productdata.filter((p) => {
            console.log(p.name + p.name.toLowerCase().includes(searchtext));
            return p.name.toLowerCase().includes(searchtext);
        })
        setfilterdata(fdata);
        console.log(filterdata);
    }


    useEffect(
        load, [searchtext]);










    return (

        <div className={styles.searchbar}>
            <FontAwesomeIcon icon={faSistrix} />

            <input type="text" onChange={getdata} placeholder="Search products here ..."></input>



        </div>
    )
}