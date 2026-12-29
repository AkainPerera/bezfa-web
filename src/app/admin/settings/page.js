import prisma from "../../../../lib/prisma";
import { revalidatePath } from "next/cache";

export default async function AdminSettings() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: 'default' }
  });

  async function updateSettings(formData) {
    "use server";
    
    await prisma.siteSettings.upsert({
      where: { id: 'default' },
      update: {
        aboutText: formData.get("aboutText"),
        facebookUrl: formData.get("facebookUrl"),
        instagramUrl: formData.get("instagramUrl"),
        twitterUrl: formData.get("twitterUrl"),
        whatsappNum: formData.get("whatsappNum"),
      },
      create: {
        id: 'default',
        aboutText: formData.get("aboutText"),
        facebookUrl: formData.get("facebookUrl"),
        instagramUrl: formData.get("instagramUrl"),
        twitterUrl: formData.get("twitterUrl"),
        whatsappNum: formData.get("whatsappNum"),
      }
    });

    revalidatePath('/about');
    revalidatePath('/admin/settings');
  }

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-outfit)', marginBottom: '2rem' }}>Site Settings</h1>
      <form action={updateSettings} className="admin-form">
        <label style={{ fontWeight: 'bold' }}>About Us Text</label>
        <textarea name="aboutText" defaultValue={settings?.aboutText || ""} className="admin-input" rows={6} required></textarea>
        
        <label style={{ fontWeight: 'bold' }}>WhatsApp Number (for checkout)</label>
        <input type="text" name="whatsappNum" defaultValue={settings?.whatsappNum || ""} className="admin-input" placeholder="e.g., 94700000000" />
        
        <label style={{ fontWeight: 'bold' }}>Instagram URL</label>
        <input type="url" name="instagramUrl" defaultValue={settings?.instagramUrl || ""} className="admin-input" placeholder="https://instagram.com/..." />
        
        <label style={{ fontWeight: 'bold' }}>Facebook URL</label>
        <input type="url" name="facebookUrl" defaultValue={settings?.facebookUrl || ""} className="admin-input" placeholder="https://facebook.com/..." />
        
        <label style={{ fontWeight: 'bold' }}>Twitter URL</label>
        <input type="url" name="twitterUrl" defaultValue={settings?.twitterUrl || ""} className="admin-input" placeholder="https://twitter.com/..." />
        
        <button type="submit" className="btn" style={{ marginTop: '1rem' }}>Save Settings</button>
      </form>
    </div>
  );
}
