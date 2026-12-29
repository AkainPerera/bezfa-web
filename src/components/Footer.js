import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div>
            <h3>BEZFA</h3>
            <p className="text-muted">Premium minimal streetwear designed for modern culture.</p>
          </div>
          <div>
            <h3>Shop</h3>
            <ul>
              <li><Link href="/shop">All Products</Link></li>
              <li><Link href="/shop?category=tshirts">T-Shirts</Link></li>
            </ul>
          </div>
          <div>
            <h3>Support</h3>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} Bezfa Clothing. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
