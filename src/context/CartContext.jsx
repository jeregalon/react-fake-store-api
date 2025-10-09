import { createContext, useState } from "react";

export const CartContext = createContext()

export function CartProvider ({ children }) {
  const [cart, setCart] = useState([
    // {
    //     "id":30,
    //     "title":"Key Holder",
    //     "description":"Attractive DesignMetallic materialFour key hooksReliable & DurablePremium Quality",
    //     "price":30,
    //     "rating":4.92,
    //     "category":"home-decoration",
    //     "images":"https://i.dummyjson.com/data/products/30/1.jpg"
    //  }
    ])

  const addToCart = product => {
    const productInCartIndex = cart.findIndex(item => item.id === product.id)

    if (productInCartIndex >= 0) {
      const newCart = structuredClone(cart)
      newCart[productInCartIndex].quantity += 1
      return setCart(newCart)
    }

    // producto no está en el carrito
    setCart(prevState => ([
      ...prevState,
      {
        ...product,
        quantity: 1
      }
    ]))
  }

  const removeFromCart = (product) => {
    setCart(prevState => prevState.filter(item => item.id !== product.id))
  }

  const clearCart = () => {
    setCart([])
  }

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  )
}