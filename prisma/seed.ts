import { PrismaClient } from "@prisma/client";
import { serviceCategories, serviceLocations } from "../src/lib/catalog";

const prisma = new PrismaClient();

async function main() {
  for (const category of serviceCategories) {
    await prisma.serviceCategory.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
        iconKey: category.iconKey,
        sortOrder: category.sortOrder,
        isActive: true,
      },
      create: {
        slug: category.slug,
        name: category.name,
        description: category.description,
        iconKey: category.iconKey,
        sortOrder: category.sortOrder,
      },
    });
  }

  const stateNames = new Map(
    serviceLocations.map((location) => [location.stateSlug, location.state]),
  );

  for (const [stateSlug, stateName] of stateNames) {
    const state = await prisma.state.upsert({
      where: { slug: stateSlug },
      update: { name: stateName },
      create: { slug: stateSlug, name: stateName },
    });

    for (const location of serviceLocations.filter(
      (candidate) => candidate.stateSlug === stateSlug,
    )) {
      await prisma.city.upsert({
        where: {
          stateId_slug: {
            stateId: state.id,
            slug: location.citySlug,
          },
        },
        update: { name: location.city },
        create: {
          stateId: state.id,
          slug: location.citySlug,
          name: location.city,
        },
      });
    }
  }

  console.info("Seeded development service categories and launch locations.");
}

main()
  .catch((error: unknown) => {
    console.error("Database seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
