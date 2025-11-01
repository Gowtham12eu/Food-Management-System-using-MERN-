import React from 'react'
import { Link } from 'react-router-dom'
export const ProductCart = ({product}) => {
  return (
    <>
    
    
        <div>
            <img src={product.images}alt="image" className="biriyani"/>
            <p className="biriyani1">{product.foodname}</p>
            <p className="biriyani2">{product.name}</p>
            <p className="biriyani3">{product.address}</p>
            <Link to={`/product/${product._id}`}><button className="btn1">Viwe Details</button></Link>
            <button className="btn2">Rating :{product.Rating}</button>
            <i className="fa-solid fa-star"></i>
        </div>

        
 
    
    </>
  )
}
