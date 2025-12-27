import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import DiscoCard from "../../components/DiscoCard/DiscoCard"
import styles from './Home.module.css'

const Home = ( { searchTerm, allProducts, loading, error } ) => {

    const getRandomProducts = (arr, count) => {
    if (!arr || arr.length === 0) return []
    const shuffle = [...arr]
    shuffle.sort(() => Math.random() - 0.5)
    return shuffle.slice(0, count)
    }

    const randomProducts = useMemo(() => {
        return getRandomProducts(allProducts, 4)
    }, [allProducts])

    return (
        <main>
            <h2 className={styles.title}>Vinilos destacados</h2>
            {loading ? (<p>Cargando ingresos...</p>) : error ? (<p>Error al cargar ingresos.</p>) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 280px))',
                    justifyContent: 'center',
                    gap: '20px'
                }}>
                    {randomProducts.map(disco => (
                        <DiscoCard key={disco.id} disco={disco}/>
                    ))}
                </div>
            )}
        </main>
    )
}

export default Home