import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting seed...')
  
  // Create Test User
  const hashedPassword = await bcrypt.hash('admin123', 10)
  await prisma.user.upsert({
    where: { email: 'admin@admin.com' },
    update: {},
    create: {
      email: 'admin@admin.com',
      name: 'Usuario Administrador',
      password: hashedPassword,
    },
  })

  // Create Categories
  const categories = ['Pantallas', 'Baterías', 'Cámaras', 'Flex de Carga', 'Tapas Traseras', 'Placas Base']
  for (const cat of categories) {
    await prisma.category.upsert({
      where: { name: cat },
      update: {},
      create: { name: cat },
    })
  }

  const screenCat = await prisma.category.findUnique({ where: { name: 'Pantallas' } })
  const batteryCat = await prisma.category.findUnique({ where: { name: 'Baterías' } })

  // Create Brands and Models
  const brandsData = [
    {
      name: 'Samsung',
      models: ['Galaxy S23 Ultra', 'Galaxy S22', 'Galaxy A54', 'Galaxy Z Fold 5'],
    },
    {
      name: 'Xiaomi',
      models: ['Redmi Note 12', 'Poco X5 Pro', 'Xiaomi 13 Pro', 'Mi 11 Lite'],
    },
    {
      name: 'Motorola',
      models: ['Moto G Stylus', 'Edge 40', 'Moto G Power'],
    },
    {
      name: 'Oppo',
      models: ['Reno 8 Pro', 'Find X5'],
    }
  ]

  for (const brandData of brandsData) {
    const brand = await prisma.brand.upsert({
      where: { name: brandData.name },
      update: {},
      create: { name: brandData.name },
    })

    for (const modelName of brandData.models) {
      const model = await prisma.model.upsert({
        where: { name_brandId: { name: modelName, brandId: brand.id } },
        update: {},
        create: { name: modelName, brandId: brand.id },
      })

      // Create products for this model
      if (screenCat) {
        await prisma.product.create({
          data: {
            name: `Pantalla Original ${modelName}`,
            description: `Repuesto de pantalla AMOLED para ${modelName}`,
            price: Math.floor(Math.random() * 200) + 50,
            stock: Math.floor(Math.random() * 50) + 5,
            modelId: model.id,
            categoryId: screenCat.id,
          }
        })
      }
      
      if (batteryCat) {
        await prisma.product.create({
          data: {
            name: `Batería 5000mAh ${modelName}`,
            description: `Batería de reemplazo para ${modelName}`,
            price: Math.floor(Math.random() * 50) + 15,
            stock: Math.floor(Math.random() * 100) + 10,
            modelId: model.id,
            categoryId: batteryCat.id,
          }
        })
      }
    }
  }

  console.log('Seed completed successfully.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })