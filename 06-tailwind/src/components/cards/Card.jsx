import React from 'react'
import { Star } from 'lucide-react'
import styles from'./Card.module.css'

const Card = (props) => {
   
    
  return (
    <div className={styles.card}>
        <div className={styles.poster}>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSat3GqG7nk8vaA8OuermODg_MPmwwtwU1omRkNAB5QTNFXg-KZ3zzugkYa12jf2QVDUwQ&usqp=CAU" alt="movie poster" />
            <button>Like<Star size={32} strokeWidth={1.5} /></button>
        </div>
        <div className={styles.info}>
            <h2>Movie Name : {props.title}</h2>
            <h4>Rating: {props.rating}</h4>
        </div>

    </div>
  )
}

export default Card