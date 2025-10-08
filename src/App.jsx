import { useEffect, useState } from 'react'
import { Products } from './components/Products'
import { Header } from './components/Header'
import useProducts from './hooks/useProducts'

function App() {
  const FAKE_STORE_LINK = 'https://fakestoreapi.com/products'
  const { products, getProducts } = useProducts()
  const [filters, setFilters] = useState({
    category: 'all',
    minPrice: 60
  })

  useEffect(() => { getProducts({ url: FAKE_STORE_LINK }) }, [])
  
  const filterProducts = (products) => {
    if (!products) return
    return products.filter(product => {
      return (
        product.price >= filters.minPrice &&
        (
          filters.category === 'all' ||
          product.category === filters.category
        )
      )
    })
  }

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
