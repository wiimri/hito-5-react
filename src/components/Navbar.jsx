import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart, faUser } from "@fortawesome/free-solid-svg-icons";
import "./Navbar.css";

const Navbar = ({ cart, setShowModal }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">Pizzería Mamma Mía</Link>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <Link className="nav-link" to="/">Inicio</Link>
          </li>
          {user && (
            <li className="nav-item">
              <Link className="nav-link" to="/profile">Perfil</Link>
            </li>
          )}
        </ul>

        <div className="d-flex align-items-center">
          {user ? (
            <button className="btn btn-outline-light me-3" onClick={logout}>
              Cerrar sesión
            </button>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline-light me-2">Iniciar sesión</Link>
              <Link to="/register" className="btn btn-outline-light me-3">Registrarse</Link>
              <Link to="/Profile" className="btn btn-outline-light me-3">Perfil</Link>
            </>
          )}

          <button
            className="btn btn-outline-success position-relative"
            onClick={() => setShowModal(true)}
          >
            <FontAwesomeIcon icon={faShoppingCart} />
            {totalItems > 0 && (
              <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
