import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import prisma from "../../../lib/prisma";
import { redirect } from "next/navigation";
import { Package, Clock, CheckCircle, Truck } from "lucide-react";

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case "PENDING":
        return <Clock className="status-icon pending" />;
      case "PAID":
        return <CheckCircle className="status-icon paid" />;
      case "SHIPPED":
        return <Truck className="status-icon shipped" />;
      case "DELIVERED":
        return <Package className="status-icon delivered" />;
      default:
        return <Package className="status-icon" />;
    }
  };

  return (
    <div className="container" style={{ padding: "4rem 1.5rem" }}>
      <h1 className="section-title" style={{ textAlign: "left", marginBottom: "3rem" }}>
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div style={{ textAlign: "center", padding: "4rem", backgroundColor: "var(--secondary)", borderRadius: "12px" }}>
          <Package size={48} style={{ color: "var(--muted)", marginBottom: "1rem" }} />
          <h3>No Orders Yet</h3>
          <p style={{ color: "var(--muted)", marginBottom: "2rem" }}>You haven't placed any orders.</p>
          <a href="/shop" className="btn">Start Shopping</a>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {orders.map((order) => (
            <div key={order.id} style={{ border: "1px solid var(--border)", borderRadius: "12px", overflow: "hidden" }}>
              <div style={{ padding: "1.5rem", backgroundColor: "var(--secondary)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", borderBottom: "1px solid var(--border)" }}>
                <div>
                  <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginBottom: "0.25rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Order Placed</p>
                  <p style={{ fontWeight: "600" }}>{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginBottom: "0.25rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Total</p>
                  <p style={{ fontWeight: "600" }}>LKR {order.total}</p>
                </div>
                <div>
                  <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginBottom: "0.25rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Order ID</p>
                  <p style={{ fontWeight: "600", fontFamily: "monospace" }}>#{order.id.slice(-8).toUpperCase()}</p>
                </div>
              </div>
              
              <div style={{ padding: "2rem 1.5rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "2rem" }}>
                  {getStatusIcon(order.status)}
                  <h3 style={{ margin: 0 }}>
                    {order.status === "PAID" ? "Preparing for Shipment" : 
                     order.status === "PENDING" ? "Awaiting Payment" : 
                     order.status}
                  </h3>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  {order.items.map((item) => (
                    <div key={item.id} style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
                      <img src={item.product.imageUrl} alt={item.product.name} style={{ width: "80px", height: "100px", objectFit: "cover", borderRadius: "8px", backgroundColor: "var(--secondary)" }} />
                      <div>
                        <h4 style={{ marginBottom: "0.25rem" }}>{item.product.name}</h4>
                        <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: "0.5rem" }}>Qty: {item.quantity}</p>
                        <p style={{ fontWeight: "600" }}>LKR {item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {order.shippingAddr && (
                <div style={{ padding: "1.5rem", borderTop: "1px solid var(--border)", backgroundColor: "var(--background)" }}>
                  <h4 style={{ marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--muted)" }}>Delivery Address</h4>
                  <p>{order.shippingAddr}</p>
                  {order.phone && <p style={{ color: "var(--muted)", marginTop: "0.25rem" }}>Phone: {order.phone}</p>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
