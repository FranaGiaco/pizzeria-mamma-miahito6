import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { getTotal } = useCart();

  return (
    <nav
      style={{
        background: "#f8d24e",
        padding: "10px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      <div>
        <Link to="/" style={{ textDecoration: "none", color: "black", fontWeight: "bold" }}>
          🍕 Pizzería Mamma Mía
        </Link>
      </div>

      <div>
        <Link to="/cart" style={{ textDecoration: "none", color: "black" }}>
          🛒 Total: ${getTotal().toLocaleString()}
        </Link>
      </div>
    </nav>
  );
}


