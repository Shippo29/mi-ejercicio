import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import ProductsPage from "./pages/ProductsPage";
import Cart from "./components/Cart";
import AdminPage from "./pages/AdminPage";
import { useState, useEffect } from "react";

function App() {
  const [route, setRoute] = useState(
    window.location.hash.replace("#", "") || "home"
  );
  useEffect(() => {
    const onHash = () =>
      setRoute(window.location.hash.replace("#", "") || "home");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <div className="App">
      <Navbar />
      <div className="container mt-3">
        <nav style={{ marginBottom: 12 }}>
          <a href="#home" className="me-2">
            Productos
          </a>
          <a href="#cart" className="me-2">
            Carrito
          </a>
          <a href="#admin">Admin</a>
        </nav>
      </div>
      {route === "home" && <ProductsPage />}
      {route === "cart" && <Cart />}
      {route === "admin" && <AdminPage />}
    </div>
  );
}

export default App;
