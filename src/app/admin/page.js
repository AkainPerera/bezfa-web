import prisma from "../../../lib/prisma";
import Link from "next/link";
import { revalidatePath } from "next/cache";

export default async function AdminProducts() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  });

  async function deleteProduct(formData) {
    "use server";
    const id = formData.get('id');
    await prisma.product.delete({ where: { id } });
    revalidatePath('/admin');
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-outfit)' }}>Products</h1>
        <Link href="/admin/new-product" className="btn">Add Product</Link>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Price (LKR)</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td><img src={product.imageUrl} alt={product.name} style={{ width: '50px', height: '50px', objectFit: 'cover' }} /></td>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product.stock}</td>
              <td>
                <form action={deleteProduct} style={{ display: 'inline' }}>
                  <input type="hidden" name="id" value={product.id} />
                  <button type="submit" style={{ color: 'red', textDecoration: 'underline' }}>Delete</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
