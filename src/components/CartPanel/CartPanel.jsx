import styles from "./CartPanel.module.css"
import { useCart } from "../../context/CartContext"
import { useNavigate } from "react-router-dom"

const CartPanel = () => {
    const {
        cartItems,
        removeFromCart,
        totalPrice,
        isCartOpen,
        closeCart
    } = useCart()

    const navigate = useNavigate()

    const goToCheckout = () => {
        closeCart()
        navigate('/checkout')
    }

    return (
        <div className={`${styles.panel} ${isCartOpen ? styles.open: ""}`}>
            <button className={styles.closeBtn} onClick={closeCart}>
            &times;
            </button>

            <h2 className={styles.title}>Tu carrito</h2>

            {cartItems.length === 0 ? (
                <p className={styles.empty}>Tu carrito está vacío.</p>
            ) : (
                <>
                    <div className={styles.items}>
                        {cartItems.map(item => (
                            <div key={item.id} className={styles.item}>
                                <img src={`/images/${item.img}`} 
                                alt={item.titulo}/>
                                <div className={styles.itemInfo}>
                                    <p className={styles.itemTitle}>{item.titulo}</p>
                                    <span>x{item.quantity}</span>
                                    <span>
                                        ${(item.precio * item.quantity).toLocaleString("es-AR")}
                                    </span>
                                </div>

                                <button
                                    className={styles.remove}
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className={styles.footer}>
                        <div className={styles.total}>
                            <span>Total:</span>
                            <strong>${totalPrice.toLocaleString("es-AR")}</strong>
                        </div>

                        <button className={styles.checkoutBtn} onClick={goToCheckout}>
                            Finalizar compra
                        </button>
                    </div>
                </>
            )}
        </div>
    )
}

export default CartPanel