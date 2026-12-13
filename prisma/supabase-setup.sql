-- Generated from prisma/schema.prisma with Prisma 6.19.3.
-- Run once in the Supabase SQL Editor on a fresh project.
BEGIN;

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "ServiceCategory" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "iconKey" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ServiceCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "State" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "State_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "City" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "stateId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "City_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProviderApplication" (
    "id" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "experience" TEXT,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProviderApplication_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ServiceCategory_slug_key" ON "ServiceCategory"("slug");

-- CreateIndex
CREATE INDEX "ServiceCategory_isActive_sortOrder_idx" ON "ServiceCategory"("isActive", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "State_slug_key" ON "State"("slug");

-- CreateIndex
CREATE INDEX "City_name_idx" ON "City"("name");

-- CreateIndex
CREATE UNIQUE INDEX "City_stateId_slug_key" ON "City"("stateId", "slug");
CREATE INDEX "ProviderApplication_createdAt_idx" ON "ProviderApplication"("createdAt");
CREATE INDEX "ProviderApplication_status_createdAt_idx" ON "ProviderApplication"("status", "createdAt");

-- AddForeignKey
ALTER TABLE "City" ADD CONSTRAINT "City_stateId_fkey" FOREIGN KEY ("stateId") REFERENCES "State"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Seed the current development service categories. Safe to re-run.
INSERT INTO "ServiceCategory" ("id", "slug", "name", "description", "iconKey", "sortOrder", "isActive", "createdAt", "updatedAt")
VALUES
  ('seed_category_electrical', 'electrical', 'Electrical', 'Wiring, repairs, installations and more.', 'zap', 1, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed_category_plumbing', 'plumbing', 'Plumbing', 'Leaks, fittings, drainage and water systems.', 'wrench', 2, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed_category_cleaning', 'cleaning', 'Cleaning', 'Home, office and move-in cleaning.', 'sparkles', 3, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed_category_painting', 'painting', 'Painting', 'Refresh walls, rooms and commercial spaces.', 'paintbrush', 4, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed_category_carpentry', 'carpentry', 'Carpentry', 'Furniture, cabinetry and wood repairs.', 'hammer', 5, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed_category_moving', 'moving', 'Moving', 'Local relocation and careful delivery help.', 'truck', 6, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed_category_gardening', 'gardening', 'Gardening', 'Garden care, landscaping and outdoor upkeep.', 'trees', 7, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed_category_repairs', 'repairs', 'Home repairs', 'Practical fixes and maintenance around the home.', 'house', 8, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT ("slug") DO UPDATE SET
  "name" = EXCLUDED."name",
  "description" = EXCLUDED."description",
  "iconKey" = EXCLUDED."iconKey",
  "sortOrder" = EXCLUDED."sortOrder",
  "isActive" = EXCLUDED."isActive",
  "updatedAt" = CURRENT_TIMESTAMP;

-- Seed supported states. Existing state IDs are preserved on re-runs.
INSERT INTO "State" ("id", "slug", "name", "createdAt", "updatedAt")
VALUES
  ('seed_state_lagos', 'lagos', 'Lagos', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed_state_oyo', 'oyo', 'Oyo', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed_state_osun', 'osun', 'Osun', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed_state_kwara', 'kwara', 'Kwara', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed_state_ondo', 'ondo', 'Ondo', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed_state_rivers', 'rivers', 'Rivers', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT ("slug") DO UPDATE SET
  "name" = EXCLUDED."name",
  "updatedAt" = CURRENT_TIMESTAMP;

-- Seed launch cities using the actual state IDs (including existing IDs).
INSERT INTO "City" ("id", "slug", "name", "stateId", "createdAt", "updatedAt")
SELECT 'seed_city_' || city."slug", city."slug", city."name", state."id", CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
FROM (VALUES
  ('lagos', 'Lagos', 'lagos'),
  ('ibadan', 'Ibadan', 'oyo'),
  ('oyo', 'Oyo', 'oyo'),
  ('osogbo', 'Osogbo', 'osun'),
  ('ilorin', 'Ilorin', 'kwara'),
  ('akure', 'Akure', 'ondo'),
  ('port-harcourt', 'Port Harcourt', 'rivers')
) AS city("slug", "name", "stateSlug")
JOIN "State" AS state ON state."slug" = city."stateSlug"
ON CONFLICT ("stateId", "slug") DO UPDATE SET
  "name" = EXCLUDED."name",
  "updatedAt" = CURRENT_TIMESTAMP;

-- Keep the public Supabase API roles from accessing marketplace tables.
-- The server-side Prisma connection uses the database owner role.
ALTER TABLE "ServiceCategory" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "State" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "City" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ProviderApplication" ENABLE ROW LEVEL SECURITY;

COMMIT;
