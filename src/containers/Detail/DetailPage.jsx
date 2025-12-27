import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./DetailPage.module.css";
import { useCart } from "../../context/CartContext";

const DetailPage = ({ allProducts }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [disco, setDisco] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);

    const { addToCart } = useCart()

    useEffect(() => {
        setLoading(true);
        if (allProducts && allProducts.length > 0) {
            const foundDisco = allProducts.find(p => p.id === id);
            if (foundDisco) {
                setDisco(foundDisco);
            } else {
                console.warn(`Disco con ID ${id} no encontrado.`);
            }
            setLoading(false);
        }
    }, [id, allProducts]);

    const handleIncrease = () => setQuantity(prev => prev + 1);
    const handleDecrease = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

    if (loading) return <h2 className={styles.statusMsg}>Cargando disco...</h2>;
    if (!disco) return <h2 className={styles.statusMsg}>Error: Disco no encontrado.</h2>;

    return (
        <div className={styles.container}>
            <button className={styles.backBtn} onClick={() => navigate(-1)}>
                ← Volver
            </button>

            <div className={styles.detailCard}>
                <div className={styles.imageSection}>
                    <img 
                        src={disco.img ? `/images/${disco.img}` : '/images/default.jpg'} 
                        alt={disco.titulo} 
                    />
                </div>

                <div className={styles.infoSection}>
                    <h1 className={styles.title}>{disco.titulo}</h1>
                    <h2 className={styles.artist}>{disco.artista}</h2>
                    <p className={styles.price}>$ {disco.precio.toLocaleString('es-AR')}</p>
                    
                    <div className={styles.specs}>
                        <p><strong>Género:</strong> {disco.genero}</p>
                        <p><strong>Año:</strong> {disco.año}</p>
                        <p className={styles.description}>{disco.descripcion}</p>
                    </div>

                    <div className={styles.actions}>
                        <div className={styles.quantitySelector}>
                            <button onClick={handleDecrease}>-</button>
                            <span>{quantity}</span>
                            <button onClick={handleIncrease}>+</button>
                        </div>

                        <button className={styles.addBtn} onClick={() => addToCart(disco, quantity)}>
                            Agregar al carrito
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DetailPage;