import './App.css'
import { useState } from 'react'
import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Home from './containers/Home/Home.jsx'
import DetailPage from './containers/Detail/DetailPage.jsx'
import { getProducts } from "./services/productServices.js"
import Catalog from "./containers/Catalog/Catalog.jsx"
import { CartProvider } from './context/CartContext.jsx'
import CartPanel from './components/CartPanel/CartPanel'
import Checkout from './containers/Checkout/Checkout.jsx'


function App() {

    const [ products, setProducts ] = useState([])
    const [ loading, setLoading ] = useState(true)
    const [ error, setError ] = useState(null)

    useEffect(() => {
      const fetchProducts = async () => {
      try {
        const data = await getProducts()
        setProducts(data)
      } catch (err) {
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    setLoading(true)
    fetchProducts()

    }, [])

  const [searchTerm, setSearchTerm] = useState('')

  const handleSearch = () => {
      if(searchTerm.trim() !== '') {
        if (searchTerm.trim() !== '') {
          setSearchTerm('')
        }
      } else {
        //Navegar a catalogo
      }
  }

  return (
    <CartProvider>
      <BrowserRouter>
      <Navbar 
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      handleSearch={handleSearch}
      allProducts={products}
      />

      <CartPanel/>

      <Routes>
        <Route
          path="/"
          element={
            <Home
              searchTerm={searchTerm}
              allProducts={products}
              loading={loading}
              error={error}
            />
          }
        />

        <Route
          path="/discos/:id"
          element={
            <DetailPage allProducts={products} />
          }
        />

        <Route
          path="/catalogo"
          element={
            <Catalog allProducts={products} />
          }
        />

        <Route 
          path="/checkout" 
          element={
            <Checkout />
          }
        />
      </Routes>
      </BrowserRouter>
    </CartProvider>
    
  )
}

export default App