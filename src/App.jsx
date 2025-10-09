import { useEffect } from 'react'
import { Products } from './components/Products'
import { Header } from './components/Header'
import useProducts from './hooks/useProducts'
import { Cart } from './components/Cart'
import { CartProvider } from './context/CartContext'

function App() {
  const FAKE_STORE_LINK = 'https://fakestoreapi.com/products'
  const { products, getProducts, filterProducts } = useProducts()
  
  useEffect(() => { getProducts({ url: FAKE_STORE_LINK }) }, [])
  
  const filteredProducts = filterProducts(products)

  return (
    <CartProvider>
      <Header />
      <Cart />
      {products ? (
        <Products 
          products={filteredProducts}
        />
      ) : (
        <p>Cargando...</p>
      )}
    </CartProvider>
    
  )
}

export default App
