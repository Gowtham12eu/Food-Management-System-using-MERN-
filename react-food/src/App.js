import './App.css';
import { Footer } from './Components/Footer';
import { Header } from './Components/Header';
import { Home } from './Pagess/Home';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductDetails } from './Components/ProductDetails';
import { useState } from 'react';
import { Finall } from './Components/Finall';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <Router>
      <ToastContainer theme="dark" position="top-center" />
      <Header cartItems={cartItems} setCartItems={setCartItems} />

      <Routes>
        {/* Home page with footer */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <Footer />
            </>
          }
        />

        {/* Search page with footer */}
        <Route
          path="/search"
          element={
            <>
              <Home />
              <Footer />
            </>
          }
        />

        {/* Product details (no footer) */}
        <Route
          path="/product/:id"
          element={
            <ProductDetails
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />

        {/* Final order page (no footer) */}
        <Route
          path="/finall"
          element={<Finall cartItems={cartItems} setCartItems={setCartItems} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
