import styles from './Navbar.module.css'
import logo from '../../assets/vinilos-indigo-logo.png'
import SearchBox from './SearchBox'
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const Navbar = ({ searchTerm, setSearchTerm, handleSearch, allProducts }) => {

    const itemCount = 0;
    const { totalItems, openCart } = useCart();

    

    return (
        <nav className={styles.navbar}>


            <Link to="/">
                <img src={logo} alt="logo" className={styles.logo} />
            </Link>

            <div className={styles.rightContent}>

                <SearchBox
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                handleSearch={handleSearch}
                allProducts={allProducts}
                />

                <div className={styles.navLinks}>
                    <Link to="/">Home</Link>
                    <Link to="/catalogo">Catálogo</Link>
                </div>

                <div className={styles.cartWrapper}>
                    <button className={styles.cartButton} onClick={openCart}>
                        🛒
                    </button>

                    {totalItems > 0 && (
                        <spán className={styles.cartBadge}>
                            {totalItems}
                        </spán>
                    )}
                </div>

            </div>
        </nav>
    )

}

export default Navbar;