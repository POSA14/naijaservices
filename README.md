# NaijaServices

NaijaServices is a Nigerian services and accommodation marketplace. This repository is being built in phases; Phase 1 establishes the Next.js application, initial brand and homepage, searchable service-category directory, and Prisma connection scaffold.

## Stack

- Next.js App Router, React, and TypeScript
- Tailwind CSS and Lucide icons
- Prisma ORM with PostgreSQL (Neon-ready)
- Zod for request and form validation as application features are added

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

Set `DATABASE_URL` in `.env` to a Neon PostgreSQL connection string. Keep `.env` private; it is ignored by Git. Then generate and validate the Prisma client:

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

The production build does not require database credentials. Database commands do require a valid `DATABASE_URL`.

## Phase 1 scope

- Responsive branded homepage and service-category search
- Search results filter the supported service taxonomy and launch locations; they do not imply that provider listings already exist
- Prisma schema, reusable client, and explicitly development-oriented seed data
- Environment-variable template for future integrations

Customer/provider accounts, live listings, bookings, payments, and administration are subsequent phases and are not represented as working features yet.
