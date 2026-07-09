import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { categories } from "../src/lib/data/categories";
import { products } from "../src/lib/data/products";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        id: cat.id,
        slug: cat.slug,
        name: cat.name,
        description: cat.description,
        image: cat.image,
        parentId: cat.parentId ?? null,
      },
    });
  }

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        id: product.id,
        slug: product.slug,
        name: product.name,
        description: product.description,
        origin: product.origin,
        price: product.price,
        salePrice: product.salePrice ?? null,
        images: product.images,
        categoryId: product.categoryId,
        inStock: product.inStock,
        weight: product.weight ?? null,
        ingredients: product.ingredients ?? null,
        halalInfo: product.halalInfo,
        featured: product.featured ?? false,
        isNew: product.isNew ?? false,
        isPromo: product.isPromo ?? false,
        tags: product.tags ?? [],
      },
    });
  }

  const adminHash = await bcrypt.hash("admin123", 10);
  await prisma.user.upsert({
    where: { email: "admin@marcheanfa.ca" },
    update: {},
    create: {
      name: "Administrateur",
      email: "admin@marcheanfa.ca",
      passwordHash: adminHash,
      role: "ADMIN",
    },
  });

  console.log(`Seeded ${categories.length} categories, ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
