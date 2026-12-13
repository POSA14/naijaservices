import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";
import { Brand } from "@/components/brand";

const links = [
  { label: "Find a service", href: "/services" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Accommodation", href: "/#accommodation" },
];

export function SiteHeader() {
  return (
    <header className="relative z-20 border-b border-line bg-white">
      <div className="page-shell flex h-[78px] items-center justify-between gap-6">
        <Brand />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/providers/join"
          className="hidden items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800 sm:inline-flex"
        >
          Join as a provider
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <details className="mobile-nav relative md:hidden">
          <summary
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-line text-ink"
            aria-label="Open navigation menu"
          >
            <Menu size={21} aria-hidden="true" />
          </summary>
          <div className="mobile-nav-panel absolute right-0 top-14 hidden min-w-56 gap-1 rounded-2xl border border-line bg-white p-2 shadow-xl">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-ink hover:bg-slate-50"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/providers/join"
              className="rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-white"
            >
              Join as a provider
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}
