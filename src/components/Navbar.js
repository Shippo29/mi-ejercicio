import React from "react";
import "./Navbar.css";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { actualizarContador } = useCart();
  const count = actualizarContador();
  return (
    <nav className="nav">
      <div className="nav-left">
        <h1 className="brand">GamerStore</h1>
      </div>
      <div className="nav-right">
        <ul className="nav-links">
          <li>Inicio</li>
          <li>Productos</li>
          <li>Ofertas</li>
          <li>Contacto</li>
        </ul>
        <button className="cart-btn">Carrito ({count})</button>
      </div>
    </nav>
  );
}
