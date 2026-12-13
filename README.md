# NaijaServices

NaijaServices is a Nigerian services and accommodation marketplace. This repository is being built in phases; Phase 1 establishes the Next.js application, initial brand and homepage, searchable service-category directory, and Prisma connection scaffold.

## Stack

- Next.js App Router, React, and TypeScript
- Tailwind CSS and Lucide icons
- Prisma ORM with Supabase PostgreSQL and Prisma’s PostgreSQL driver adapter
- Zod for request and form validation as application features are added

## How the app works

The current app is the first marketplace phase, so it provides a branded homepage and a working service-category directory. Provider accounts and live job matching are not available yet.

1. The homepage (`src/app/page.tsx`) presents the service categories, launch cities, marketplace steps, and accommodation/provider phase notices. The search form submits with `GET` to `/services`, using `query` and `location` URL parameters.
2. The directory (`src/app/services/page.tsx`) reads those parameters on the server. It filters the service taxonomy by the search term and displays the selected launch city. Since providers have not been onboarded yet, results show categories only. They do not claim that providers are available in that city.
3. Category and city definitions live in `src/lib/catalog.ts`. Category cards link back to the directory with a prefilled search term. This shared catalogue is also used by the development seed.
4. `prisma/schema.prisma` defines the lookup tables and provider interest applications. `prisma/seed.ts` upserts the catalogue as development data. The directory currently reads the shared catalogue in code; connecting its results to persisted records is part of the later marketplace phase.
5. `src/lib/db.ts` creates a reusable Prisma client with `@prisma/adapter-pg` and the Supabase transaction-pooler `DATABASE_URL`. `prisma.config.ts` uses `DIRECT_URL` for Prisma CLI operations such as schema validation and database setup. Both values are supplied through `.env`; credentials are never included in the repository.

### Project layout

- `src/app/` - homepage, directory route, global styles, metadata, and icon
- `src/components/` - reusable brand, navigation, footer, and category-card UI
- `src/lib/` - shared category/location catalogue and database client
- `prisma/` - initial PostgreSQL schema and development seed
- `public/` - local brand mark and homepage illustration

## Requirements

- Node.js 20.9 or newer
- npm
- A PostgreSQL database for database push and seed commands

## Windows setup

From the repository folder, install dependencies and create a local environment file:

```powershell
npm.cmd install
Copy-Item .env.example .env
```

Create a Supabase project, then open **Connect** in its dashboard and copy the pooler connection strings:

- Set `DATABASE_URL` to the **Transaction pooler** URL (port `6543`) for the app. Add `?pgbouncer=true` if it is not already present.
- Set `DIRECT_URL` to the **Session pooler** URL (port `5432`) for Prisma CLI operations. A direct database URL can be used instead when your network supports it.

Replace the placeholders in `.env` with the values from Supabase. URL-encode any special characters in the database password. Keep `.env` private; it is ignored by Git. Then generate and validate the Prisma client:

For a fresh Supabase database, open **SQL Editor**, paste the contents of [`prisma/supabase-setup.sql`](prisma/supabase-setup.sql), and run it once. It creates the current Prisma tables, indexes, foreign key, development categories and launch locations, and enables row-level security so public API keys cannot read these tables. The current app accesses the database through server-side Prisma. Do not run this setup script on a database that already has these tables.

The provider interest form stores applications in the `ProviderApplication` table. If you already set up the earlier schema, update it with `npm.cmd run db:push` after configuring `DIRECT_URL`, or run [`prisma/provider-application-migration.sql`](prisma/provider-application-migration.sql) in the Supabase SQL Editor. Provider submissions require a working `DATABASE_URL` and an updated database schema.

The supplied Supabase project URL and API keys are stored in the ignored `.env.local`. `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and the legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` are client-safe. `SUPABASE_SECRET_KEY` and `SUPABASE_SERVICE_ROLE_KEY` are server-only; never expose them through client components or public endpoints. The API keys do not provide the PostgreSQL password, so `DATABASE_URL` and `DIRECT_URL` still need the database connection strings from Supabase **Connect** before Prisma can connect.

```powershell
npm.cmd run db:generate
npm.cmd run db:validate
```

Create the initial development schema and seed service categories and launch locations:

```powershell
npm.cmd run db:push
npm.cmd run db:seed
```

Start the app and run the quality checks:

```powershell
npm.cmd run dev
npm.cmd run lint
npm.cmd run build
```

The production build does not require database credentials. Prisma CLI commands require the configured `DIRECT_URL`; database operations additionally require a reachable Supabase database. The schema remains PostgreSQL-compatible and does not depend on Supabase-specific database features.

## Phase 1 scope

- Responsive branded homepage and service-category search
- Search results filter the supported service taxonomy and launch locations; they do not imply that provider listings already exist
- Prisma schema, reusable client, and explicitly development-oriented seed data
- Environment-variable template for future integrations

Provider accounts, live listings, bookings, payments, and administration are subsequent phases. The current provider form registers interest only; it does not create an account or publish a listing.
