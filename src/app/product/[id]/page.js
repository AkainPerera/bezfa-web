import prisma from "../../../../lib/prisma";
import AddToCartButton from "../../../components/AddToCartButton";

export default async function ProductDetail({ params }) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id }
  });

  if (!product) {
    return <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}><h2>Product not found.</h2></div>;
  }

  return (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
        <div style={{ backgroundColor: 'var(--secondary)' }}>
          <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
        </div>
        <div>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', textTransform: 'uppercase', fontFamily: 'var(--font-outfit)' }}>{product.name}</h1>
          <p style={{ fontSize: '1.5rem', color: 'var(--muted)', marginBottom: '2rem' }}>LKR {product.price}</p>
          <p style={{ marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '1.8' }}>{product.description}</p>
          <div style={{ marginBottom: '2rem' }}>
            <span style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Availability:</span>
            {product.stock > 0 ? (
              <span style={{ color: 'green' }}>In Stock ({product.stock})</span>
            ) : (
              <span style={{ color: 'red' }}>Out of Stock</span>
            )}
          </div>
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
