import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://naijaservices.ng",
  ),
  title: {
    default: "NaijaServices | Find Services. Hire Professionals. Get Things Done.",
    template: "%s | NaijaServices",
  },
  description:
    "Discover local service categories and launch locations for NaijaServices, a marketplace built for Nigeria.",
  openGraph: {
    title: "NaijaServices",
    description: "Find Services. Hire Professionals. Get Things Done.",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-NG" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
