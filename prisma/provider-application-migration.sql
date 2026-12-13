-- Add provider interest submissions to an existing NaijaServices database.
-- Safe to run more than once in the Supabase SQL Editor.
BEGIN;

CREATE TABLE IF NOT EXISTS "ProviderApplication" (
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

CREATE INDEX IF NOT EXISTS "ProviderApplication_createdAt_idx"
    ON "ProviderApplication"("createdAt");
CREATE INDEX IF NOT EXISTS "ProviderApplication_status_createdAt_idx"
    ON "ProviderApplication"("status", "createdAt");

ALTER TABLE "ProviderApplication" ENABLE ROW LEVEL SECURITY;

COMMIT;
