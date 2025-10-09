import './Products.css'
import { AddToCartIcon, RemoveFromCartIcon } from './Icons'
import { useContext } from "react"
import { useCart } from '../hooks/useCart'
import { CartContext } from "../context/CartContext"

export function Products ({ products }) {
  const { checkProductInCart } = useCart()
  const { addToCart, removeFromCart } = useContext(CartContext)

  return (
    <main className='products'>
      <ul>
        {products.slice(0, 10).map(product => {
          const isProductInCart = checkProductInCart(product)
          return (
            <li key={product.id}>
              {/* <img
                src={product.image}
                alt={product.title}
              /> */}
              <div>
                <strong>{product.title}</strong> - ${product.price}
              </div>
              <div>
                <button onClick={
                    isProductInCart
                      ? () => removeFromCart(product)
                      : () => addToCart(product)
                  }
                >
                  {
                    isProductInCart
                      ? <RemoveFromCartIcon />
                      : <AddToCartIcon />
                  }
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </main>
  )
}