import { useState } from "react"

export async function getProductsFromApi({ url }) {
  const res = await fetch(url)
  const products = await res.json()
  return products?.map(product => ({
    id: product.id,
    title: product.title,
    price: product.price,
    description: product.description,
    category: product.category,
    // image: product.image,
    rating: product.rating
  }))
}

export default function useProducts () {
  const [products, setProducts] = useState()
  const [filters, setFilters] = useState({
    category: 'all',
    minPrice: 60
  })

  const getProducts = async ({ url }) => {
    const newProducts = await getProductsFromApi({ url })
    setProducts(newProducts)
  }

  const changeMinPrice = ({ newMinPrice }) => {
    setFilters(prevState => ({
      ...prevState,
      minPrice: newMinPrice
    }))
  }

  const changeCategory = ({ newCategory }) => {
    setFilters(prevState => ({
      ...prevState,
      category: newCategory
    }))
  }

  return { products, getProducts, filters, changeMinPrice, changeCategory }
}