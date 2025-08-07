import React from "react";
import pizzas from "../data/pizzas";

const Home = ({ addToCart }) => {
  const handleClick = (pizza) => {
    console.log("Agregando pizza:", pizza.nombre);
    addToCart(pizza);
  };

  return (
    <div className="home">
      <h1 style={{ textAlign: "center", marginTop: "2rem" }}>
        Bienvenido a Mamma Mía <span role="img" aria-label="pizza">🍕</span>
      </h1>

      <div
        className="pizza-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          padding: "2rem",
        }}
      >
        {pizzas.map((pizza) => (
          <div
            key={pizza.nombre}
            className="pizza-card"
            style={{
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              borderRadius: "10px",
              overflow: "hidden",
              background: "#fff",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <img
              src={pizza.imagen} 
              alt={`Pizza ${pizza.nombre}`}
              style={{ width: "100%", height: "180px", objectFit: "cover" }}
              onError={(e) => {
                e.target.src = "https://placehold.co/250x180?text=Sin+Imagen";
              }}
            />
            <div style={{ padding: "1rem" }}>
              <h3>{pizza.nombre}</h3>
              <p>Ingredientes: {pizza.ingredientes.join(", ")}</p>
              <strong>${pizza.precio}</strong>
            </div>
            <button
              onClick={() => handleClick(pizza)}
              style={{
                backgroundColor: "#ffc107",
                border: "none",
                padding: "10px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
