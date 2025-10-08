import { useEffect } from 'react'
import { Products } from './components/Products'
import useProducts from './hooks/useProducts'

function App() {
  const FAKE_STORE_LINK = 'https://fakestoreapi.com/products'
  const { products, getProducts } = useProducts()

  useEffect(() => { getProducts({ url: FAKE_STORE_LINK }) }, [])
  
  return (
    <>
      <button onClick={() => getProducts({ url: FAKE_STORE_LINK })}></button>
      {products ? (
        <Products 
          products={products}
        />
      ) : (
        <p>Cargando...</p>
      )}
    </>
    
  )
}

export default App
