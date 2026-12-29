import Link from "next/link";
import prisma from "../../lib/prisma";
import ProductCard from "../components/ProductCard";

export default async function Home() {
  const products = await prisma.product.findMany({
    take: 3,
    orderBy: { createdAt: 'desc' }
  });

  return (
    <>
      <section className="hero">
        <img 
          src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
          alt="Bezfa Clothing Collection" 
          className="hero-image"
        />
        <div className="hero-content">
          <h1 className="hero-title">Elevate Your Standard</h1>
          <p className="hero-subtitle">Premium streetwear for the modern individual.</p>
          <Link href="/shop" className="btn">Shop Collection</Link>
        </div>
      </section>

      <section className="container" style={{ padding: '6rem 1.5rem' }}>
        <h2 className="section-title">New Arrivals</h2>
        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
