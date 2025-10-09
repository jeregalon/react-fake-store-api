import { useContext, useState } from "react"
import { FiltersContext } from "../context/FiltersContext"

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
  
  // 3- Consumir el contexto
  const { filters, setFilters } = useContext(FiltersContext)

  const getProducts = async ({ url }) => {
    const newProducts = await getProductsFromApi({ url })
    setProducts(newProducts)
  }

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

  return { products, getProducts, filterProducts, filters, changeMinPrice, changeCategory }
}