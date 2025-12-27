import React from 'react'
import { Link } from 'react-router-dom'
import styles from './DiscoCard.module.css'
import { useCart } from '../../context/CartContext';

const DiscoCard = ({ disco, handleAddToCart }) => {
    
    const { addToCart } = useCart()
    
    const formattedPrice = new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        minimumFractionDigits: 2,
    }).format(disco.precio)

    const imgPath = `/images/${disco.img}`

    return (
        <>
        <Link
            to={`/discos/${disco.id}`}
            className={styles.cardLink}
            style={{ textDecoration: 'none'}}
        >
            <div className={styles.tarjetaDisco}>
                <h2>{disco.titulo}</h2>
                <img src={imgPath} alt={disco.titulo}/>
                <h3>{disco.artista}</h3>
                <p>{formattedPrice}</p>
                <button className={styles.btnComprar} 
                    onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        addToCart(disco, 1)
                    }}
                >
                    Agregar al carrito
                </button>
            </div>
        </Link>
        </>

    )
}

export default DiscoCard