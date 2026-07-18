"use client";

import { useState } from "react";
import { Product } from "../types/Product";
import { addToCart } from "../redux/cartSlice";
import { useAppDispatch } from "../redux/hooks";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="product-card">
        <img
          src={product.image}
          alt={product.title}
          onClick={() => setShowModal(true)}
          style={{ cursor: "pointer" }}
        />

        <div className="product-info">
          <h3 className="product-title">{product.title}</h3>
          <p className="product-price">${product.price}</p>

          <button
            className="add-button"
            onClick={() => dispatch(addToCart(product))}
          >
            Agregar al carrito
          </button>
        </div>
      </div>

      {showModal && (
        <div
          style={{
            position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
            backgroundColor: "rgba(0,0,0,0.6)", zIndex: 1000,
            display: "flex", justifyContent: "center", alignItems: "center"
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              background: "#fff", padding: "25px", borderRadius: "10px",
              maxWidth: "400px", textAlign: "center", margin: "0 20px"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ color: "#1e293b", marginBottom: "15px" }}>{product.title}</h3>
            <p style={{ color: "#475569", marginBottom: "20px", lineHeight: "1.5" }}>
              {product.summary || "No hay un resumen disponible para este libro."}
            </p>
            <button
              onClick={() => setShowModal(false)}
              style={{
                background: "#0ea5e9", color: "white", border: "none",
                padding: "10px 20px", borderRadius: "8px", cursor: "pointer", fontWeight: "bold"
              }}
            >
              Cerrar Resumen
            </button>
          </div>
        </div>
      )}
    </>
  );
}