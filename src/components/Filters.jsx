import { useState, useId } from 'react'
import './Filters.css'
import useProducts from '../hooks/useProducts'

export function Filters () {
  const [minPrice, setMinPrice] = useState(0)
  const { changeCategory, changeMinPrice } = useProducts()
  const minPriceFilterId = useId() 
  const categoryFilterId = useId() 

  const handleChangeMinPrice = (event) => {
    const newMinPrice = event.target.value
    setMinPrice(newMinPrice)
    changeMinPrice({ newMinPrice })
  }

  const handleChangeCategory = (event) => {
    const newCategory = event.target.value
    changeCategory({ newCategory })
  }

  return (
    <section className="filters">
      <div>
        <label htmlFor={minPriceFilterId}>Precio</label>
        <input 
          type='range'
          id={minPriceFilterId}
          min='0'
          max='1000'
          onChange={handleChangeMinPrice}
        />
        <span>${minPrice}</span>
      </div>
      <div>
        <label htmlFor={categoryFilterId}>Categoría</label>
        <select 
          id={categoryFilterId} 
          onChange={handleChangeCategory}
        >
          <option value='all'>Todas</option>
          <option value={`men's clothing`}>Ropa de hombre</option>
          <option value='jewelery'>Joyería</option>
          <option value='electronics'>Electrónica</option>
          <option value={`women's clothing`}>Ropa de mujer</option>
        </select>
      </div>
    </section>
  )
}