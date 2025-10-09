import { useEffect, useState } from 'react'
import { Products } from './components/Products'
import { Header } from './components/Header'
import useProducts from './hooks/useProducts'

function App() {
  const FAKE_STORE_LINK = 'https://fakestoreapi.com/products'
  const { products, getProducts, filters, changeMinPrice, changeCategory } = useProducts()
  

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
      <Header 
        changeMinPrice={changeMinPrice}
        changeCategory={changeCategory}
      />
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
