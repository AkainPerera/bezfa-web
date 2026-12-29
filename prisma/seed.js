const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  await prisma.siteSettings.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      aboutText: 'Bezfa Clothing is a premium streetwear brand focusing on modern, minimalistic aesthetics.',
      facebookUrl: 'https://facebook.com',
      instagramUrl: 'https://instagram.com',
      whatsappNum: '94700000000'
    }
  })

  const count = await prisma.product.count()
  if (count === 0) {
    await prisma.product.createMany({
      data: [
        {
          name: 'Essential Onyx Tee',
          description: 'A premium heavy-weight cotton t-shirt in pure black. Minimalist branding on the chest.',
          price: 3500.00,
          imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          stock: 50
        },
        {
          name: 'Ghost White Oversized Tee',
          description: 'Oversized fit, drop shoulder t-shirt in stark white. Features our signature geometric logo.',
          price: 3800.00,
          imageUrl: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          stock: 30
        },
        {
          name: 'Midnight Cargo Pants',
          description: 'Tactical cargo pants with functional pockets and a tapered fit.',
          price: 6500.00,
          imageUrl: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          stock: 20
        }
      ]
    })
  }
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
