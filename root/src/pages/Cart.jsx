import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function PizzaDetail() {
  const { id } = useParams();
  const [pizza, setPizza] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("/pizzas.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((p) => p.id === parseInt(id));
        setPizza(found || null);
      })
      .catch(() => setPizza(null));
  }, [id]);

  if (!pizza) return <p>Cargando o pizza no encontrada...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{pizza.name}</h2>
      <img
        src={pizza.img}
        alt={pizza.name}
        style={{ maxWidth: "300px", borderRadius: "8px" }}
      />
      <p>Precio: ${pizza.price.toLocaleString()}</p>
      <button
        onClick={() => addToCart(pizza)}
        style={{
          background: "#f8d24e",
          border: "none",
          padding: "10px 20px",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Añadir al carrito
      </button>
    </div>
  );
}
