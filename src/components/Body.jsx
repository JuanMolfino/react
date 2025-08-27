import React from 'react'
import Item from './Item.jsx'

function Body() {
  return (
    <div>
        <Item classname="product1" producto="Queso Gouda" precio="10000"/>
        <Item classname="product2" producto="Sardo Fresco" precio="12000"/>
        <Item classname="product3" producto="Sardo Estacionado" precio="15000"/>
        <Item classname="product4" producto="Muzzarella" precio="13000"/>
        
    </div>
  )
}

export default Body
