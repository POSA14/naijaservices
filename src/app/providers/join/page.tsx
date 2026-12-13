import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { serviceCategories, serviceLocations } from "@/lib/catalog";
import { submitProviderApplication } from "./actions";

export const metadata: Metadata = {
  title: "Join as a provider",
  description:
    "Register your interest in joining the NaijaServices network of local professionals.",
};

type JoinPageProps = {
  searchParams: Promise<{ status?: string }>;
};

const joinSteps = [
  { icon: BadgeCheck, title: "Tell us your service", description: "Choose the work you want to be found for." },
  { icon: MapPin, title: "Choose your city", description: "We’re starting with seven Nigerian cities." },
  { icon: CheckCircle2, title: "We’ll keep your interest", description: "Your application is saved for the launch team." },
];

export default async function ProviderJoinPage({ searchParams }: JoinPageProps) {
  const { status } = await searchParams;

  return (
    <>
      <SiteHeader />
      <main className="min-h-[70vh] bg-[#f5f7fa]">
        <section className="overflow-hidden bg-ink text-white">
          <div className="page-shell relative py-14 sm:py-20">
            <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-brand/20 blur-3xl" />
            <div className="relative max-w-3xl">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Back to home
              </Link>
              <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-emerald-200">
                <BriefcaseBusiness size={14} aria-hidden="true" />
                For local professionals
              </p>
              <h1 className="mt-5 text-4xl font-extrabold tracking-[-0.05em] sm:text-6xl">
                Let good work
                <span className="block text-emerald-300">get noticed.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                Register your interest in the NaijaServices provider network.
                We’re preparing to welcome skilled professionals across our
                launch cities.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-200">
                <span className="inline-flex items-center gap-2">
                  <MapPin size={16} className="text-emerald-300" aria-hidden="true" />
                  7 launch cities
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck size={16} className="text-emerald-300" aria-hidden="true" />
                  Clear, direct applications
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 size={16} className="text-emerald-300" aria-hidden="true" />
                  Takes about 2 minutes
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="page-shell grid gap-10 py-10 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <aside className="lg:sticky lg:top-8 lg:self-start">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand">
              A simple first step
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Start with the work you do best.
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted">
              Share a few details so we can understand your service and location.
              Submitting this form registers your interest; it does not create an
              account or publish a listing.
            </p>
            <div className="mt-7 grid gap-4">
              {joinSteps.map(({ icon: StepIcon, title, description }) => {
                return (
                  <div key={title} className="flex gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-brand">
                      <StepIcon size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-ink">{title}</span>
                      <span className="mt-1 block text-xs leading-5 text-muted">{description}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </aside>

          <div className="rounded-[1.75rem] border border-line bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">Provider interest form</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">Your professional details</h2>
              <p className="mt-2 text-sm text-muted">Fields marked * are required.</p>
            </div>

            {status === "success" && (
              <div role="status" className="mb-6 flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p><strong>Thanks for registering your interest.</strong> Your details have been saved for the provider launch.</p>
              </div>
            )}
            {status === "invalid" && (
              <div role="alert" className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                Please check each field and choose a listed service and launch city.
              </div>
            )}
            {status === "unavailable" && (
              <div role="alert" className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                We couldn’t save your details right now. Please try again in a little while.
              </div>
            )}

            <form action={submitProviderApplication} className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-ink">
                Full name *
                <input required name="fullName" autoComplete="name" minLength={2} maxLength={100} placeholder="Your name" className="form-field" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-ink">
                Phone number *
                <input required name="phone" type="tel" autoComplete="tel" minLength={7} maxLength={30} placeholder="e.g. 080 1234 5678" className="form-field" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-ink sm:col-span-2">
                Email address *
                <input required name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" className="form-field" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-ink">
                Main service *
                <select required name="category" defaultValue="" className="form-field">
                  <option value="" disabled>Select a service</option>
                  {serviceCategories.map((category) => <option key={category.slug} value={category.slug}>{category.name}</option>)}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold text-ink">
                Your city *
                <select required name="city" defaultValue="" className="form-field">
                  <option value="" disabled>Select a launch city</option>
                  {serviceLocations.map((location) => <option key={location.citySlug} value={location.citySlug}>{location.city}, {location.state}</option>)}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold text-ink sm:col-span-2">
                A little about your experience <span className="font-normal text-muted">(optional)</span>
                <textarea name="experience" maxLength={500} rows={4} placeholder="What kind of jobs do you take on?" className="form-field resize-y" />
                <span className="text-xs font-normal text-muted">Up to 500 characters. Please don’t include sensitive personal information.</span>
              </label>
              <div className="absolute -left-[10000px]" aria-hidden="true">
                <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto">
                  Register my interest <ArrowRight size={16} aria-hidden="true" />
                </button>
                <p className="mt-3 text-xs leading-5 text-muted">By submitting, you agree that NaijaServices may use these details to contact you about provider onboarding.</p>
              </div>
            </form>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
