import React, { Fragment } from 'react';

export const Finall = ({ cartItems, setCartItems }) => {

  // Function to remove an item from the cart
  const removeItem = (id) => {
    const updatedCart = cartItems.filter(item => item.product._id !== id);
    setCartItems(updatedCart);
  };

  return (
    <>
      {cartItems.map((item) => (
        <Fragment key={item.product._id}>
          <div className="details">
            <hr className="cart-lines"/>
            <img 
              src={item.product.images} 
              alt={item.product.name} 
              style={{ width: '150px', height: '150px' }} 
            />
            <p className="header2">{item.product.name}</p>
            <h2>$ #{item.product.Price}</h2>
            <button className="minu">-</button>
            <button className="Value-add">{item.qty}</button>
            <button className="Pluss">+</button>
            <i 
              className="fa-solid fa-trash" 
              onClick={() => removeItem(item.product._id)}
              style={{ cursor: 'pointer', color: 'red' }}
            ></i>
          </div>
        </Fragment>
      ))}

      <div className="box">
        <h5>Order Summary</h5>
        <hr className="box1"/>
        <p>Subtotal: {cartItems.reduce((acc, item) => acc + item.qty, 0)} Units</p>
        <p>Est. Total: ₹{cartItems.reduce((acc, item) => acc + item.qty * item.product.Price, 0)}</p>
        <button className="button1">Place Order</button>
      </div>
    </>
  );
};
