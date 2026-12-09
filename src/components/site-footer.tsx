import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/brand";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="page-shell grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr] md:py-16">
        <div>
          <Brand light />
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
            A better way to find local services and get everyday jobs moving.
            Built for communities across Nigeria.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
            Explore
          </h2>
          <div className="mt-4 grid gap-3 text-sm text-slate-200">
            <Link className="hover:text-emerald-300" href="/services">
              Service categories
            </Link>
            <Link className="hover:text-emerald-300" href="/#accommodation">
              Accommodation
            </Link>
            <Link className="hover:text-emerald-300" href="/#how-it-works">
              How it works
            </Link>
          </div>
        </div>
        <div id="provider">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
            For professionals
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-200">
            Provider onboarding is part of the next build phase. We’re preparing
            a simple way for Nigerian professionals to join.
          </p>
          <Link
            href="/services"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-300 hover:text-white"
          >
            Explore the directory
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="page-shell flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} NaijaServices. Made for Nigeria.</span>
          <span>Find Services. Hire Professionals. Get Things Done.</span>
        </div>
      </div>
    </footer>
  );
}
