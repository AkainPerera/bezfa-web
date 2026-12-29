"use client";

import { useCart } from "../context/CartContext";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  return (
    <button 
      onClick={() => addToCart(product)} 
      className="btn" 
      style={{ width: '100%', fontSize: '1.2rem', padding: '1rem' }}
      disabled={product.stock <= 0}
    >
      {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
    </button>
  );
}
