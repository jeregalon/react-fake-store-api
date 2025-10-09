import { useContext } from "react"
import { CartContext } from "../context/CartContext"

export const useCart = () => {
    const { cart } = useContext(CartContext)

    const checkProductInCart = (product) => {
        return cart.some(item => item.id === product.id)
    }

    if (cart === undefined) {
        throw new Error('useCart must be used within a CartProvider')
    }

    return { checkProductInCart }

}