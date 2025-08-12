import { useCart } from "../context/CartContext";


export default function PizzaCard({ pizza }) {
  const { addToCart } = useCart();

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "10px",
        textAlign: "center",
        background: "white",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      <img
        src={pizza.img}
        alt={pizza.name}
        style={{
          width: "100%",
          borderRadius: "8px 8px 0 0",
          objectFit: "cover",
          height: "180px"
        }}
      />
      <h3>{pizza.name}</h3>
      <p style={{ fontWeight: "bold" }}>${pizza.price.toLocaleString()}</p>

      <button
        onClick={() => addToCart(pizza)}
        style={{
          background: "#f8d24e",
          border: "none",
          padding: "8px 12px",
          cursor: "pointer",
          borderRadius: "5px",
          fontWeight: "bold"
        }}
      >
        Añadir 🛒
      </button>
    </div>
  );
}


