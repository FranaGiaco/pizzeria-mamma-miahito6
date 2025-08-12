import { useEffect, useState } from "react";
import PizzaCard from "../components/PizzaCard";

export default function Home() {
  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {
    // Puedes cambiar la ruta al fetch dependiendo de tu archivo de datos
    fetch("/pizzas.json")
      .then((res) => res.json())
      .then((data) => setPizzas(data))
      .catch((err) => console.error("Error cargando pizzas:", err));
  }, []);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "20px",
        padding: "20px"
      }}
    >
      {pizzas.map((pizza) => (
        <PizzaCard key={pizza.id} pizza={pizza} />
      ))}
    </div>
  );
}
