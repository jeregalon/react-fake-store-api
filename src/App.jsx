import { useEffect, useState } from 'react'
import { Products } from './components/Products'
import { Header } from './components/Header'
import useProducts from './hooks/useProducts'

function App() {
  const FAKE_STORE_LINK = 'https://fakestoreapi.com/products'
  const { products, getProducts, filterProducts } = useProducts()
  
  useEffect(() => { getProducts({ url: FAKE_STORE_LINK }) }, [])
  
  const filteredProducts = filterProducts(products)

  return (
    <>
      <Header />
      {products ? (
        <Products 
          products={filteredProducts}
        />
      ) : (
        <p>Cargando...</p>
      )}
    </>
    
  )
}

export default App
