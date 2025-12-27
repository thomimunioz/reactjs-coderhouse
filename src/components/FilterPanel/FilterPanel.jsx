import React from 'react'
import styles from './FilterPanel.module.css'

const FilterPanel = ( { 
    allProducts,
    selectedGenre, setSelectedGenre,
    maxPrice, setMaxPrice,
    sortOrder, setSortOrder
}) => {
    const genres = ['Todos', ...new Set(allProducts.map(p => p.genero))]

    return (
        <div className={styles.panel}>

                <h3>Filtros</h3>

                <div className={styles.filterGroup}>
                    <label>Género</label>
                    <select value={selectedGenre} onChange={(e) => setSelectedGenre(e.target.value)}>
                        {genres.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                </div>


            <div className={styles.filterGroup}>
                <label>Precio máximo: ${maxPrice.toLocaleString()}</label>
                <input 
                    type="range"
                    min="0"
                    max="100000"
                    step="5000"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}/>
            </div>

            <div className={styles.filterGroup}>
                <label>Ordenar por</label>
                <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                    <option value="default">Relevancia</option>
                    <option value="price-asc">Menor precio</option>
                    <option value="price-desc">Mayor precio</option>
                    <option value="year-asc">Más antiguos</option>
                    <option value="year-desc">Más recientes</option>
                </select>
            </div>

            <button
                className={styles.resetBtn}
                onClick={() => {
                    setSelectedGenre('Todos')
                    setMaxPrice(100000)
                    setSortOrder('default')
                }}
                >
                Limpiar filtros
            </button>
        </div>
    )
}

export default FilterPanel