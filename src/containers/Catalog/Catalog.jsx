import React, { useState, useMemo, use } from 'react'
import DiscoCard from "../../components/DiscoCard/DiscoCard"
import styles from './Catalog.module.css'
import FilterPanel from '../../components/FilterPanel/FilterPanel'

const Catalog = ({ allProducts }) => {
    const [selectedGenre, setSelectedGenre] = useState('Todos')
    const [maxPrice, setMaxPrice] = useState(100000)
    const [sortOrder, setSortOrder] = useState('default')


    const filteredProducts = useMemo(() => {
        let result = [...allProducts]

        if (selectedGenre !== 'Todos') {
            result = result.filter(p => p.genero === selectedGenre)
        }

        result = result.filter(p => p.precio <= maxPrice)

        if (sortOrder === 'price-asc') result.sort((a, b) => a.precio - b.precio)
        if (sortOrder === 'price-desc') result.sort((a,b) => b.precio - a.precio)
        if (sortOrder === 'year-asc') result.sort((a,b) => a.año - b.año)
        if (sortOrder === 'year-desc') result.sort((a,b) => b.año - a.año)

        return result
    }, [allProducts, selectedGenre, maxPrice, sortOrder])

    return (

        <div className={styles.catalogContainer}>
            <aside className={styles.filterSide}>
                <FilterPanel
                allProducts={allProducts}
                selectedGenre={selectedGenre}
                setSelectedGenre={setSelectedGenre}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                sortOrder={sortOrder}
                setSortOrder={setSortOrder}
                />
            </aside>

            <main className={styles.productsMain}>
                <div className={styles.productGrid}>
                    {filteredProducts.map(disco => (
                        <DiscoCard key={disco.id} disco={disco}/>
                    ))}
                </div>
                {filteredProducts.length === 0 && (
                    <p className={styles.noResults}>No se encontraron discos.</p>
                )}
            </main>
        </div>

    )
}

export default Catalog