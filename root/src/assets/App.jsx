import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Home from "../pages/Home";
import Cart from "../pages/Cart";
import PizzaDetail from "../pages/PizzaDetail";
import { CartProvider } from "../context/CartContext";

export default function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/pizza/:id" element={<PizzaDetail />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}



