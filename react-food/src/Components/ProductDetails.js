import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
export const ProductDetails = ({ cartItems, setCartItems }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/restaurant/${id}`)
      .then(res => res.json())
      .then(res => setProduct(res.product))
      .catch(err => console.log(err));
  }, [id]);



const addToCart = () => {
  if (!product) return;

  const itemExist = cartItems.find(
    item => item.product && item.product._id === product._id
  );

  if (!itemExist) {
    const newItem = { product, qty };
    setCartItems(prev => [...prev, newItem]);
    toast.success("Added to Cart Successfully");
  } else {
    toast.error("Product already in Cart");
  }
};


  const plusCart = () => {
    setQty(qty + 1);
  };

  const minusCart = () => {
    if (qty > 1) setQty(qty - 1);
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="Add-to-cart">
      <div className="Add-to-carts">
        <img src={product.images} alt={product.foodname} />
      </div>

      <div className="cart-Details">
        <h2 className="header1">{product.name}</h2>
        <h5 className="cart-id">Product {product._id}</h5>
        <hr className="cart-line" />
      </div>

      <div className="rating">
        <i className="fa-solid fa-star"></i>
        <i className="fa-solid fa-star"></i>
        <i className="fa-solid fa-star"></i>
        <i className="fa-solid fa-star"></i>
        <i className="fa-solid fa-star"></i>
      </div>

      <div className="Product-ruppe">
        <h2>₹{product.Price}</h2>
      </div>

      <div className="Btn3">
        <button className="minus" onClick={minusCart}>-</button>
        <button className="Values-add">{qty}</button>
        <button className="Plus" onClick={plusCart}>+</button>
        <button className="cart-main" onClick={addToCart}>Add To Cart</button>
      </div>

      <div className="Description-cart">
        <p>Descriptions</p>
      </div>
      <div className="Description-carts">
        <p>{product.foodname} is a fragrant and flavorful rice dish, cooked with a blend of spices and tender meat or vegetables.</p>
      </div>

      <div className="sold">
        Sold BY: {product.name}
      </div>
    </div>
  );
};
