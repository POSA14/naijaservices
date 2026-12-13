import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronDown,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ServiceCategoryCard } from "@/components/service-category-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { serviceCategories, serviceLocations } from "@/lib/catalog";

const steps = [
  {
    number: "01",
    title: "Tell us what you need",
    description:
      "Choose a service and your city. A clear brief makes it easier to find the right kind of help.",
  },
  {
    number: "02",
    title: "Compare your options",
    description:
      "Review profiles, experience and quotes when local professionals join the directory.",
  },
  {
    number: "03",
    title: "Get the job done",
    description:
      "Agree the details directly and keep the work moving with a clear plan.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="overflow-hidden bg-ink text-white">
          <div className="page-shell grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-[1.03fr_0.97fr] lg:py-20">
            <div className="relative z-10">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-emerald-200">
                <Sparkles size={14} aria-hidden="true" />
                Local help, made easier
              </p>
              <h1 className="mt-6 max-w-2xl text-5xl font-extrabold leading-[1.06] tracking-[-0.055em] sm:text-6xl lg:text-[4.35rem]">
                Find good help.
                <span className="mt-1 block text-emerald-300">
                  Get life moving.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                Discover local service categories and launch locations for
                Nigeria’s new home for getting things done.
              </p>

              <form
                action="/services"
                method="get"
                className="mt-9 grid gap-2 rounded-3xl bg-white p-2.5 shadow-2xl shadow-black/20 sm:grid-cols-[1fr_0.78fr_auto] sm:rounded-full"
                aria-label="Search services by type and location"
              >
                <label className="flex min-w-0 items-center gap-3 rounded-2xl px-3 sm:px-4">
                  <Search
                    size={19}
                    className="shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span className="sr-only">What service do you need?</span>
                  <input
                    type="search"
                    name="query"
                    placeholder="What service do you need?"
                    className="h-12 min-w-0 flex-1 bg-transparent text-sm font-medium text-ink outline-none placeholder:text-slate-400"
                  />
                </label>
                <label className="flex items-center gap-3 rounded-2xl border-t border-slate-100 px-3 sm:border-l sm:border-t-0 sm:px-4">
                  <MapPin
                    size={19}
                    className="shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span className="sr-only">Choose a location</span>
                  <select
                    name="location"
                    defaultValue=""
                    className="h-12 min-w-0 flex-1 appearance-none bg-transparent text-sm font-medium text-slate-600 outline-none"
                  >
                    <option value="">All launch locations</option>
                    {serviceLocations.map((location) => (
                      <option key={location.citySlug} value={location.citySlug}>
                        {location.city}, {location.state}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                </label>
                <button
                  type="submit"
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-bold text-white transition hover:bg-brand-dark"
                >
                  Search
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </form>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-300">
                <span className="text-slate-400">Starting in</span>
                {["Lagos", "Ibadan", "Osogbo", "Ilorin"].map((city) => (
                  <span key={city} className="inline-flex items-center gap-1.5">
                    <Check size={13} className="text-emerald-300" aria-hidden="true" />
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
              <div className="absolute -left-8 top-12 h-32 w-32 rounded-full bg-brand/25 blur-3xl" />
              <div className="absolute -right-6 bottom-8 h-40 w-40 rounded-full bg-emerald-300/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/20">
                <Image
                  src="/naijaservices-hero.svg"
                  alt="Illustration of a local professional ready to help"
                  width={720}
                  height={620}
                  priority
                  className="h-auto w-full rounded-[1.5rem]"
                />
                <div className="absolute bottom-7 left-7 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink shadow-xl sm:bottom-9 sm:left-9">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-brand">
                    <BadgeCheck size={21} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold">Made for local</span>
                    <span className="mt-0.5 block text-[11px] text-muted">
                      Communities across Nigeria
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-line bg-white py-5">
          <div className="page-shell flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs font-semibold text-slate-500 sm:justify-between sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={17} className="text-brand" aria-hidden="true" />
              Built with trust in mind
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-brand" aria-hidden="true" />
              Starting in 7 Nigerian cities
            </span>
            <span className="inline-flex items-center gap-2">
              <BadgeCheck size={17} className="text-brand" aria-hidden="true" />
              Provider verification is coming
            </span>
          </div>
        </section>

        <section id="categories" className="section-space">
          <div className="page-shell">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand">
                  Explore the directory
                </p>
                <h2 className="mt-3 max-w-xl text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-4xl">
                  What can we help you with?
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-base">
                  Start with a service category, then choose a city to see what’s
                  available in your area.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex w-fit items-center gap-2 text-sm font-bold text-brand hover:text-brand-dark"
              >
                Browse all categories
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {serviceCategories.map((category) => (
                <ServiceCategoryCard key={category.slug} category={category} />
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="bg-white py-20 sm:py-24">
          <div className="page-shell">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand">
                Simple from the start
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-4xl">
                Getting things done, in three steps
              </h2>
              <p className="mt-4 text-sm leading-6 text-muted sm:text-base">
                A clearer path from looking for help to agreeing the work.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {steps.map((step) => (
                <article key={step.number} className="relative border-t-2 border-emerald-100 pt-6">
                  <span className="text-xs font-extrabold tracking-[0.16em] text-brand">
                    STEP {step.number}
                  </span>
                  <h3 className="mt-4 text-xl font-bold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="accommodation" className="section-space">
          <div className="page-shell">
            <div className="overflow-hidden rounded-[2rem] bg-[#eaf4f1]">
              <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-14">
                <div className="max-w-2xl">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand">
                    A place to call home
                  </p>
                  <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-4xl">
                    Accommodation, with local insight.
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                    Property search and agent listings are planned for a later
                    phase. We’ll show listings only when agents have added them
                    and their status is clear.
                  </p>
                </div>
                <div className="flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-white text-brand shadow-sm lg:mr-4">
                  <MapPin size={34} strokeWidth={1.5} aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-20 sm:pb-24">
          <div className="page-shell">
            <div className="rounded-[2rem] bg-ink px-7 py-10 text-white sm:px-12 sm:py-14">
              <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
                    For local professionals
                  </p>
                  <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
                    Good work deserves to be found.
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
                    We’re welcoming local professionals ahead of launch. Share
                    your details and we’ll keep you updated as onboarding opens.
                  </p>
                </div>
                <Link
                  href="/providers/join"
                  className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-emerald-50"
                >
                  Join as a provider
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
