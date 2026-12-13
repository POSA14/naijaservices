"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { serviceCategories, serviceLocations } from "@/lib/catalog";

const applicationSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(30),
  category: z.string(),
  city: z.string(),
  experience: z.string().trim().max(500).optional(),
});

export async function submitProviderApplication(formData: FormData) {
  const website = formData.get("website");
  if (typeof website === "string" && website.trim()) {
    redirect("/providers/join?status=success");
  }

  const parsed = applicationSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    category: formData.get("category"),
    city: formData.get("city"),
    experience: formData.get("experience"),
  });

  const validCategory = serviceCategories.some(
    (category) => category.slug === parsed.data?.category,
  );
  const validCity = serviceLocations.some(
    (location) => location.citySlug === parsed.data?.city,
  );

  if (!parsed.success || !validCategory || !validCity) {
    redirect("/providers/join?status=invalid");
  }

  try {
    await prisma.providerApplication.create({
      data: parsed.data,
    });
  } catch {
    redirect("/providers/join?status=unavailable");
  }

  redirect("/providers/join?status=success");
}
