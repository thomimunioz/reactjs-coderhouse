import React from 'react'
import styles from './Navbar.module.css'
import { useNavigate } from 'react-router-dom'

const SearchBox = ({ searchTerm, setSearchTerm, handleSearch, allProducts }) => {
    
    const navigate = useNavigate()

    const productsToFilter = allProducts || []

    const showSuggestions = searchTerm.length > 2

    const filteredSuggestions = showSuggestions ? productsToFilter.filter(disco => {
        const term = searchTerm.toLowerCase()

        const titleMatch = (disco.titulo || '').toLowerCase().includes(term)
        const artistMatch = (disco.artista || '').toLowerCase().includes(term)

        return titleMatch || artistMatch
    }).slice(0, 5)
    : []

    const handleSuggestionClick = (disco) => {
        navigate(`/discos/${disco.id}`)
        setSearchTerm('')
    }

    return (
        <div className={styles.searchContainer}>
            <input 
            type='text'
            placeholder='Buscar disco...'
            value={searchTerm}
            className={styles.searchInput}
            onChange={(e) => setSearchTerm(e.target.value)}
            />
        
            <button
            onClick={handleSearch}
            className={styles.searchButton}>
                <img src="/icons/search.png" 
                style={{ height: '28px', width: '28px', display: 'block' }}
                alt="Buscar"/>
            </button>

            {(filteredSuggestions.length > 0 && showSuggestions) && (
                <div className={styles.suggestionsDropdown}>
                    {filteredSuggestions.map(disco => (
                        <div
                        key={disco.id}
                        className={styles.suggestionItem}
                        onClick={() => handleSuggestionClick(disco)}>
                            {disco.titulo} - {disco.artista}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default SearchBox