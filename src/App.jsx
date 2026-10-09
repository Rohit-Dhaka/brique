import "./App.css";

import { useState } from "react";

import { CartProvider } from "./context/CartContext";

import BrandPromise from "./components/home/BrandPromise";
import Contact from "./components/home/Contact";
import Gallery from "./components/home/Gallery";
import Hero from "./components/home/Hero";
import MenuHighlights from "./components/home/MenuHighlights";
import TrustSection from "./components/home/TrustSection";

import Footer from "./components/layout/Footer";
// import CartDrawer from "./components/layout/CartDrawer";
import CartDrawer from "./components/home/CartDrawer";
import Navbar from "./components/layout/Navbar";

function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartProvider>

      {/* Hero already contains Navbar */}
        <Navbar
        onCartClick={() => setCartOpen(true)}
      />      
      <Hero />

      <BrandPromise />

      <MenuHighlights />

      <Gallery />

      <TrustSection />

      <Contact />

      <Footer />

      {/* Global Cart */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
      />

    </CartProvider>
  );
}

export default App;