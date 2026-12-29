"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";
import { useSession, signOut } from "next-auth/react";
import { ShoppingBag, User, LogOut } from "lucide-react";

export default function Navbar() {
  const { cartItems, toggleCart } = useCart();
  const { data: session } = useSession();
  
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container">
        <Link href="/" className="logo">
          BEZFA
        </Link>
        <div className="nav-links">
          <Link href="/shop">Shop</Link>
          <Link href="/about">About Us</Link>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          {session ? (
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Link href="/orders" title="My Orders">
                <User size={24} />
              </Link>
              <button onClick={() => signOut()} title="Logout">
                <LogOut size={24} />
              </button>
            </div>
          ) : (
            <Link href="/login" title="Sign In">
              <User size={24} />
            </Link>
          )}
          
          <button className="cart-btn" onClick={toggleCart} title="Cart">
            <ShoppingBag size={24} />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
        </div>
      </div>
    </nav>
  );
}
