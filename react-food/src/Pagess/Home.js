import React, { useEffect, useState } from 'react';
import { ProductCart } from '../Components/ProductCart';
import { useSearchParams } from 'react-router-dom';

export const Home = () => {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams(); // fixed spelling

  useEffect(() => {
    const keyword = searchParams.get("keyword") || "";
    fetch(`${process.env.REACT_APP_API_URL}/restaurant?keyword=${keyword}`) // removed extra +
      .then(res => res.json())
      .then(res => setProducts(res.products || [])) // fallback
      .catch(err => console.error(err));
  }, [searchParams]);

  return (
    <div className="container">
      {products.length > 0 ? (
        products.map(product => (
          <ProductCart key={product._id} product={product} />
        ))
      ) : (
        <p>No products found</p>
      )}
    </div>
  );
};
