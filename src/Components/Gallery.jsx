import React from 'react'
import styles from '../css/Gallery.module.css';

export default function Gallery() {


  const data = [
    {
      "id": 1
    },
    {
      "id": 2
    },
    {
      "id": 3
    },
    {
      "id": 4
    },
    {
      "id": 5
    }, { "id": 6 }, { "id": 7 }, { "id": 8 }, { "id": 9 }, { "id": 10 }, { "id": 11 }, { "id": 12 }



  ]


  return (


    <div className={styles.gallery}>

      {

        data.map((p) => (
          <div className={styles.product}>

            <div>{p.id}</div>
            <div>Name</div>
            <div>Detail</div>


          </div>





        )






        )

      }








    </div>

  )




}
