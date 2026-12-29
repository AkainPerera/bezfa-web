"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigating to product detail
    addToCart(product);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Link href={`/product/${product.id}`} className="product-card" style={{ display: 'block' }}>
        <div className="product-image-container">
          <img src={product.imageUrl} alt={product.name} className="product-image" />
        </div>
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-price">LKR {product.price}</p>
          <button 
            onClick={handleAddToCart} 
            className="btn btn-outline" 
            style={{ marginTop: '1rem', width: '100%', display: 'flex', gap: '0.5rem', justifyContent: 'center' }}
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        </div>
      </Link>
    </motion.div>
  );
}
