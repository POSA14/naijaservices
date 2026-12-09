import Image from "next/image";
import Link from "next/link";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5"
      aria-label="NaijaServices home"
    >
      <Image
        src="/naijaservices-mark.svg"
        alt=""
        width={42}
        height={42}
        priority
      />
      <span
        className={`text-[1.05rem] font-extrabold tracking-[-0.04em] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        Naija<span className={light ? "text-emerald-300" : "text-brand"}>Services</span>
      </span>
    </Link>
  );
}
