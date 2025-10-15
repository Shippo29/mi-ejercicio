import React, { createContext, useContext, useEffect, useState } from "react";
import productosInitial from "../data/productos";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

function normalizeProduct(p) {
  return {
    id: p.id,
    nombre: p.nombre || p.name || "Producto",
    precio: Number(p.precio ?? p.price ?? 0),
    imagen: p.imagen || p.image || "/img/ps5.jpg",
  };
}

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("carrito")) || [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    if (window.animateCartBadge) window.animateCartBadge();
    // dispatch event for external listeners
    document.dispatchEvent(
      new CustomEvent("cartChanged", {
        detail: { count: carrito.reduce((a, b) => a + b.cantidad, 0) },
      })
    );
  }, [carrito]);

  function guardarCarrito(list) {
    setCarrito(list);
  }

  function agregarAlCarrito(product) {
    const p = normalizeProduct(product);
    setCarrito((prev) => {
      const item = prev.find((x) => x.id === p.id);
      if (item) {
        return prev.map((x) =>
          x.id === p.id ? { ...x, cantidad: x.cantidad + 1 } : x
        );
      }
      return [
        ...prev,
        {
          id: p.id,
          nombre: p.nombre,
          precio: p.precio,
          cantidad: 1,
          imagen: p.imagen,
        },
      ];
    });
    if (window.showToast)
      window.showToast(`${p.nombre} agregado al carrito 🛒`);
  }

  function eliminarDelCarrito(id) {
    setCarrito((prev) => prev.filter((p) => p.id !== id));
  }

  function cambiarCantidad(id, nuevaCantidad) {
    setCarrito((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, cantidad: Number(nuevaCantidad) } : p
      )
    );
  }

  function incrementar(id) {
    setCarrito((prev) =>
      prev.map((p) => (p.id === id ? { ...p, cantidad: p.cantidad + 1 } : p))
    );
  }

  function decrementar(id) {
    setCarrito((prev) => {
      const item = prev.find((p) => p.id === id);
      if (!item) return prev;
      if (item.cantidad > 1)
        return prev.map((p) =>
          p.id === id ? { ...p, cantidad: p.cantidad - 1 } : p
        );
      return prev.filter((p) => p.id !== id);
    });
  }

  function actualizarContador() {
    return carrito.reduce((acc, p) => acc + (p.cantidad || 0), 0);
  }

  function mostrarCarrito() {
    // La UI React debe usar el estado directamente; esta función queda como shim
    return carrito;
  }

  function finalizarCompra() {
    if (carrito.length === 0) {
      if (window.showToast) return window.showToast("Carrito vacío");
      alert("Carrito vacío");
      return;
    }
    const currentUser = window.getCurrentUser ? window.getCurrentUser() : null;
    const userDiscount =
      currentUser && currentUser.discount ? currentUser.discount : 0;
    let total = 0;
    carrito.forEach((item) => {
      const baseDiscount = item.discount || userDiscount || 0;
      let extraDiscount = 0;
      if (
        currentUser &&
        currentUser.referralCode &&
        String(currentUser.referralCode).toLowerCase() === "duoc"
      )
        extraDiscount = 0.2;
      const totalDiscount = Math.min(baseDiscount + extraDiscount, 0.8);
      const price = Math.round(item.precio * (1 - totalDiscount));
      total += price * item.cantidad;
    });
    const points = Math.floor(total / 1000);
    if (currentUser) {
      if (window.addPointsToUser)
        window.addPointsToUser(currentUser.id, points + 10);
      const msg = `Compra finalizada. Total: $${total.toLocaleString(
        "es-CL"
      )}. Has ganado ${points + 10} puntos.`;
      if (window.showToast) window.showToast(msg);
      else alert(msg);
    } else {
      const msg = `Compra finalizada. Total: $${total.toLocaleString(
        "es-CL"
      )}. Inicia sesión para acumular puntos.`;
      if (window.showToast) window.showToast(msg);
      else alert(msg);
    }
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.push({
      id: Date.now(),
      items: carrito,
      total,
      userId: currentUser ? currentUser.id : null,
      date: new Date().toISOString(),
    });
    localStorage.setItem("orders", JSON.stringify(orders));
    setCarrito([]);
  }

  const value = {
    carrito,
    agregarAlCarrito,
    eliminarDelCarrito,
    cambiarCantidad,
    incrementar,
    decrementar,
    guardarCarrito,
    actualizarContador,
    mostrarCarrito,
    finalizarCompra,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export default CartContext;
