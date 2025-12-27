import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import Swal from 'sweetalert2'
import styles from './Checkout.module.css'

const Checkout = () => {
    const { cartItems, totalPrice, clearCart } = useCart()
    const navigate = useNavigate()

    const handleFinalizarCompra = () => {
        Swal.fire({
            title: '¡Compra confirmada!',
            text: 'Tus vinilos ya están en camino a la batea de tu casa.',
            icon: 'success',
            color: '#fff',
            background: '#1d1d1d',
            confirmButtonColor: '#f5c400',
            confirmButtonText: '¡Entendido!',
            backdrop: `rgba(0,0,123,0.4)`
        }).then((result) => {
            if(result.isConfirmed) {
                clearCart()
                navigate('/')
            }
        })
    }

    if (cartItems.length === 0) {
        return (
            <div className={styles.container}>
                <h2>Tu carrito está vacío</h2>
                <button onClick={() => navigate('/')} className={styles.btnFinal}>Ir a la tienda</button>
            </div>
        )
    }

    return (
            <div className={styles.container}>
                <h1 className={styles.title}>Resumen de Compra</h1>
                
                <div className={styles.resumen}>
                    {cartItems.map(item => (
                        <div key={item.id} className={styles.item}>
                            <img src={`/images/${item.img}`} alt={item.titulo} />
                            <div className={styles.info}>
                                <h3>{item.titulo}</h3>
                                <p className={styles.artist}>{item.artista}</p>
                                <p className={styles.unitDetails}>
                                    {item.quantity} unidades x ${item.precio.toLocaleString('es-AR')}
                                </p>
                            </div>
                            <span className={styles.subtotal}>
                                ${(item.precio * item.quantity).toLocaleString('es-AR')}
                            </span>
                        </div>
                    ))}
                </div>

                <div className={styles.totalSection}>
                    <h2>Monto Total</h2>
                    <div className={styles.priceBig}>
                        ${totalPrice.toLocaleString('es-AR')}
                    </div>
                    <button onClick={handleFinalizarCompra} className={styles.btnFinal}>
                        Confirmar Reserva
                    </button>
                </div>
            </div>
    )
}

export default Checkout