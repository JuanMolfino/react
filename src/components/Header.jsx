import React from 'react'
import Navbar from './Navbar.jsx'
import Logo from './Logo.jsx'
import Cart from './cart.jsx'

function Header() {
  return (
    <div className='header'>
        <p>header</p>
      <Navbar className="nav"/>
      <Logo className="logo"/>
      <Cart className="cart"/>
    </div>
  )
}

export default Header
