import prisma from "../../../../lib/prisma";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export default function NewProduct() {
  async function createProduct(formData) {
    "use server";
    
    await prisma.product.create({
      data: {
        name: formData.get("name"),
        description: formData.get("description"),
        price: parseFloat(formData.get("price")),
        imageUrl: formData.get("imageUrl"),
        stock: parseInt(formData.get("stock"), 10)
      }
    });

    revalidatePath("/admin");
    revalidatePath("/shop");
    revalidatePath("/");
    redirect("/admin");
  }

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-outfit)', marginBottom: '2rem' }}>Add New Product</h1>
      <form action={createProduct} className="admin-form">
        <input type="text" name="name" placeholder="Product Name" className="admin-input" required />
        <textarea name="description" placeholder="Description" className="admin-input" rows={4} required></textarea>
        <input type="number" name="price" placeholder="Price (LKR)" className="admin-input" step="0.01" required />
        <input type="number" name="stock" placeholder="Stock Amount" className="admin-input" required />
        <input type="url" name="imageUrl" placeholder="Image URL (e.g., https://...)" className="admin-input" required />
        <button type="submit" className="btn" style={{ marginTop: '1rem' }}>Create Product</button>
      </form>
    </div>
  );
}
