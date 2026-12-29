import Link from "next/link";

export default function AdminLayout({ children }) {
  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2 style={{ marginBottom: '2rem', fontFamily: 'var(--font-outfit)' }}>Admin Panel</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link href="/admin">Products</Link>
          <Link href="/admin/settings">Site Settings</Link>
          <Link href="/" style={{ marginTop: '2rem', color: 'var(--muted)' }}>&larr; Back to Site</Link>
        </nav>
      </aside>
      <main className="admin-content">
        {children}
      </main>
    </div>
  );
}
