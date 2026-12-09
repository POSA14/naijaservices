import type { Metadata } from "next";
import { MapPin, Search } from "lucide-react";
import { ServiceCategoryCard } from "@/components/service-category-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { serviceCategories, serviceLocations } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Explore services",
  description:
    "Browse service categories and launch locations for NaijaServices in Nigeria.",
};

type SearchParams = Promise<{
  query?: string | string[];
  location?: string | string[];
}>;

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const query = typeof params.query === "string" ? params.query.trim() : "";
  const locationSlug =
    typeof params.location === "string" ? params.location : "";
  const location = serviceLocations.find(
    (candidate) => candidate.citySlug === locationSlug,
  );
  const normalizedQuery = query.toLocaleLowerCase();
  const results = serviceCategories.filter((category) =>
    `${category.name} ${category.description}`
      .toLocaleLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <>
      <SiteHeader />
      <main className="min-h-[65vh]">
        <section className="bg-ink py-14 text-white sm:py-20">
          <div className="page-shell">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-300">
              Service directory
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
              Find a service category
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
              Search the categories and launch cities currently planned for
              NaijaServices. Provider listings will be added in a later phase.
            </p>
            <form
              action="/services"
              method="get"
              className="mt-8 grid max-w-3xl gap-2 rounded-3xl bg-white p-2 sm:grid-cols-[1fr_0.8fr_auto] sm:rounded-full"
              aria-label="Filter service categories"
            >
              <label className="flex items-center gap-3 rounded-2xl px-3 sm:px-4">
                <Search size={18} className="text-brand" aria-hidden="true" />
                <span className="sr-only">Search service categories</span>
                <input
                  type="search"
                  name="query"
                  defaultValue={query}
                  placeholder="Try plumbing or cleaning"
                  className="h-12 min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-slate-400"
                />
              </label>
              <label className="flex items-center gap-3 rounded-2xl border-t border-slate-100 px-3 sm:border-l sm:border-t-0 sm:px-4">
                <MapPin size={18} className="text-brand" aria-hidden="true" />
                <span className="sr-only">Filter by city</span>
                <select
                  name="location"
                  defaultValue={location?.citySlug ?? ""}
                  className="h-12 min-w-0 flex-1 bg-transparent text-sm text-slate-600 outline-none"
                >
                  <option value="">All launch locations</option>
                  {serviceLocations.map((city) => (
                    <option key={city.citySlug} value={city.citySlug}>
                      {city.city}, {city.state}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="h-12 rounded-full bg-brand px-6 text-sm font-bold text-white transition hover:bg-brand-dark"
              >
                Search
              </button>
            </form>
          </div>
        </section>

        <section className="page-shell py-12 sm:py-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-brand">
                {location
                  ? `Launch area: ${location.city}, ${location.state}`
                  : "Current launch categories"}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">
                {query ? `Results for “${query}”` : "Browse all services"}
              </h2>
            </div>
            <p className="text-sm text-muted">
              {results.length} {results.length === 1 ? "category" : "categories"}
            </p>
          </div>

          <p className="mt-5 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm leading-6 text-slate-700">
            This directory currently lists service categories, not individual
            providers. Provider profiles and live availability are planned for
            the next phase.
          </p>

          {results.length > 0 ? (
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {results.map((category) => (
                <ServiceCategoryCard key={category.slug} category={category} />
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
              <h3 className="text-lg font-bold text-ink">
                No matching categories yet
              </h3>
              <p className="mt-2 text-sm text-muted">
                Try a different service term or clear your search.
              </p>
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
