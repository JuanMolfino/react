import React from 'react'

function Item(props) {
  return (
    <div className='product'>
      <h2>Producto : {props.producto} </h2>
      <h3>Precio : {props.precio}</h3>
    </div>
  )
}

export default Item
