"use client";

import { books } from "../data/data";
import ProductCard from "./ProductCard";
import "../styles/product-grid.css";

export default function ProductGrid() {
  return (
    <div className="product-grid">
      {books.map((book) => (
        <ProductCard key={book.id} product={book} />
      ))}
    </div>
  );
}