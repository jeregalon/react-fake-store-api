import { Filters } from './Filters'

export function Header ({ changeMinPrice, changeCategory }) {
  return (
    <header>
      <h1>React Shop</h1>
      <Filters 
        changeMinPrice={changeMinPrice}
        changeCategory={changeCategory}
      />
    </header>
  )
}