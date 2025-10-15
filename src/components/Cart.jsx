import React from "react";
import { useCart } from "../context/CartContext";
import "./Cart.css";

export default function Cart() {
  const {
    carrito,
    incrementar,
    decrementar,
    eliminarDelCarrito,
    finalizarCompra,
  } = useCart();
  const total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
  return (
    <div className="cart-page container">
      <h2>Carrito</h2>
      {carrito.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <table className="table table-dark">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {carrito.map((item) => (
              <tr key={item.id}>
                <td className="d-flex align-items-center gap-2">
                  <img src={item.imagen} className="cart-thumb" alt="" />{" "}
                  <div>{item.nombre}</div>
                </td>
                <td>${item.precio.toLocaleString("es-CL")}</td>
                <td>
                  <div className="qty-controls">
                    <button
                      className="btn btn-sm btn-outline-light"
                      onClick={() => decrementar(item.id)}
                    >
                      −
                    </button>
                    <span className="px-2">{item.cantidad}</span>
                    <button
                      className="btn btn-sm btn-outline-light"
                      onClick={() => incrementar(item.id)}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td>
                  ${(item.precio * item.cantidad).toLocaleString("es-CL")}
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => eliminarDelCarrito(item.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className="d-flex justify-content-between align-items-center mt-3">
        <h4>Total: ${total.toLocaleString("es-CL")}</h4>
        <button className="btn btn-primary" onClick={finalizarCompra}>
          Finalizar compra
        </button>
      </div>
    </div>
  );
}
