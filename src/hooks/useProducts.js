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

  const getProducts = async ({ url }) => {
    const newProducts = await getProductsFromApi({ url })
    setProducts(newProducts)
  }

  return { products, getProducts }
}