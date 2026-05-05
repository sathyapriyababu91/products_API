import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Product';
import ProductDetails from "./pages/ProductDetails";
import { Route, Routes } from 'react-router-dom';


function App() {
  return (
    <div>
      <Navbar/>

      <Routes>
         <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />

      </Routes>
      </div>
  );
}

export default App