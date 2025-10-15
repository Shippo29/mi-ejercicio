import React from "react";
import "./ProductCard.css";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { agregarAlCarrito } = useCart();
  const title = product.nombre || product.name;
  const price = product.precio || product.price;
  const desc = product.descripcion || product.description;
  const img = product.imagen || product.image || product.imageUrl;

  return (
    <div className="card">
      <div className="card-img" style={{ backgroundImage: `url(${img})` }} />
      <div className="card-body">
        <h3>{title}</h3>
        <p className="price">${(price / 1000).toFixed(2)}</p>
        <p className="desc">{desc}</p>
        <button className="add-btn" onClick={() => agregarAlCarrito(product)}>
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}
