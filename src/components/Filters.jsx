import { useState } from 'react'
import './Filters.css'

export function Filters () {
  const [minPrice, setMinPrice] = useState(0)

  const handleChangeMinPrice = (event) => {
    const newMinPrice = event.target.value
    setMinPrice(newMinPrice)
  }

  return (
    <section className="filters">
      <div>
        <label htmlFor="price">Precio</label>
        <input 
          type='range'
          id='price'
          min='0'
          max='1000'
          onChange={handleChangeMinPrice}
        />
        <span>${minPrice}</span>
      </div>
      <div>
        <label htmlFor="category">Categoría</label>
        <select id="category">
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