import Link from "next/link";
import {
  ArrowUpRight,
  Hammer,
  House,
  Paintbrush,
  Sparkles,
  Trees,
  Truck,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ServiceCategory } from "@/lib/catalog";

const icons: Record<ServiceCategory["iconKey"], LucideIcon> = {
  zap: Zap,
  wrench: Wrench,
  sparkles: Sparkles,
  paintbrush: Paintbrush,
  hammer: Hammer,
  truck: Truck,
  trees: Trees,
  house: House,
};

export function ServiceCategoryCard({
  category,
}: {
  category: ServiceCategory;
}) {
  const Icon = icons[category.iconKey];
  const href = `/services?query=${encodeURIComponent(category.name)}`;

  return (
    <Link
      href={href}
      className="group rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-[0_16px_40px_-24px_rgba(16,36,58,0.28)] sm:p-6"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-brand transition group-hover:bg-brand group-hover:text-white">
        <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="mt-5 flex items-center justify-between gap-2">
        <span className="font-bold text-ink">{category.name}</span>
        <ArrowUpRight
          size={17}
          className="text-slate-400 transition group-hover:text-brand"
          aria-hidden="true"
        />
      </span>
      <span className="mt-2 block text-sm leading-6 text-muted">
        {category.description}
      </span>
    </Link>
  );
}
