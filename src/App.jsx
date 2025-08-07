import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/registerpage";
import Login from "./pages/Login";
import PizzaDetails from "./pages/PizzaDetails";
import NotFound from "./pages/NotFound";
import CartModal from "./components/CartModal";
import Profile from "./pages/Profile";

const App = () => {
  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const addToCart = (pizza) => {
    const existing = cart.find((item) => item.nombre === pizza.nombre);
    if (existing) {
      setCart(cart.map(item =>
        item.nombre === pizza.nombre
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      ));
    } else {
      setCart([...cart, {
        nombre: pizza.nombre,
        precio: pizza.precio,
        imagen: pizza.imagen,
        cantidad: 1
      }]);
    }
    setShowModal(true);
  };

  const handleRemove = (pizza) => {
    const updatedCart = cart.map(item =>
      item.nombre === pizza.nombre
        ? { ...item, cantidad: item.cantidad - 1 }
        : item
    ).filter(item => item.cantidad > 0);
    setCart(updatedCart);
  };

  const handleAdd = (pizza) => {
    setCart(cart.map(item =>
      item.nombre === pizza.nombre
        ? { ...item, cantidad: item.cantidad + 1 }
        : item
    ));
  };

  const handleDelete = (pizza) => {
    setCart(cart.filter(item => item.nombre !== pizza.nombre));
  };

  const handlePay = () => {
    alert("Gracias por tu compra 🍕");
    setCart([]);
    setShowModal(false);
  };

return (
  <>
    <Navbar cart={cart} setShowModal={setShowModal} />
    <Routes>
      <Route path="/" element={<Home addToCart={addToCart} />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/pizza/:id" element={<PizzaDetails addToCart={addToCart} />} />
      <Route path="*" element={<NotFound />} />
    </Routes>

    {showModal && (
      <CartModal
        show={showModal}
        cartItems={cart}
        onClose={() => setShowModal(false)}
        onAdd={handleAdd}
        onRemove={handleRemove}
        onDelete={handleDelete}
        onPay={handlePay}
      />
    )}
  </>
);
};

export default App;
