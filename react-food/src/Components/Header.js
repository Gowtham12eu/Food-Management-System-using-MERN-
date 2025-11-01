import React from 'react'
import { Search } from './Search'
import { Link } from 'react-router-dom'
export const Header = ({cartItems}) => {
  return (
    <>
      <nav className="navbar">
        <Link to="/"><img src="/images/20.avif" alt="Logo" width="70" className="headone"/></Link>
        <div className="nav-link">
            <Search/>
        </div>
        
            <h3 className="cart-icon">Cart</h3>
            <Link to="/finall"><h3 className="cart-value">{cartItems.length}</h3></Link>
    </nav>    
    </>
  )
}
