import prisma from "../../../lib/prisma";

export const metadata = {
  title: "About Us | Bezfa Clothing",
};

export default async function About() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: 'default' }
  });

  return (
    <div className="container" style={{ padding: '4rem 1.5rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      <h1 className="section-title">About Us</h1>
      
      <div style={{ fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '3rem' }}>
        {settings?.aboutText || "Bezfa Clothing is a premium streetwear brand."}
      </div>

      <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-outfit)' }}>Follow Us</h2>
      <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center' }}>
        {settings?.instagramUrl && (
          <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            Instagram
          </a>
        )}
        {settings?.facebookUrl && (
          <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            Facebook
          </a>
        )}
        {settings?.twitterUrl && (
          <a href={settings.twitterUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            Twitter
          </a>
        )}
      </div>
    </div>
  );
}
