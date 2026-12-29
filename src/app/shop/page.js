import prisma from "../../../lib/prisma";
import ProductCard from "../../components/ProductCard";

export const metadata = {
  title: "Shop | Bezfa Clothing",
};

export default async function Shop() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <h1 className="section-title">All Products</h1>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
