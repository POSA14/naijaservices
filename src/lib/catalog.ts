export const serviceCategories = [
  {
    slug: "electrical",
    name: "Electrical",
    description: "Wiring, repairs, installations and more.",
    iconKey: "zap",
    sortOrder: 1,
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    description: "Leaks, fittings, drainage and water systems.",
    iconKey: "wrench",
    sortOrder: 2,
  },
  {
    slug: "cleaning",
    name: "Cleaning",
    description: "Home, office and move-in cleaning.",
    iconKey: "sparkles",
    sortOrder: 3,
  },
  {
    slug: "painting",
    name: "Painting",
    description: "Refresh walls, rooms and commercial spaces.",
    iconKey: "paintbrush",
    sortOrder: 4,
  },
  {
    slug: "carpentry",
    name: "Carpentry",
    description: "Furniture, cabinetry and wood repairs.",
    iconKey: "hammer",
    sortOrder: 5,
  },
  {
    slug: "moving",
    name: "Moving",
    description: "Local relocation and careful delivery help.",
    iconKey: "truck",
    sortOrder: 6,
  },
  {
    slug: "gardening",
    name: "Gardening",
    description: "Garden care, landscaping and outdoor upkeep.",
    iconKey: "trees",
    sortOrder: 7,
  },
  {
    slug: "repairs",
    name: "Home repairs",
    description: "Practical fixes and maintenance around the home.",
    iconKey: "house",
    sortOrder: 8,
  },
] as const;

export type ServiceCategory = (typeof serviceCategories)[number];

export const serviceLocations = [
  { city: "Lagos", citySlug: "lagos", state: "Lagos", stateSlug: "lagos" },
  { city: "Ibadan", citySlug: "ibadan", state: "Oyo", stateSlug: "oyo" },
  { city: "Oyo", citySlug: "oyo", state: "Oyo", stateSlug: "oyo" },
  { city: "Osogbo", citySlug: "osogbo", state: "Osun", stateSlug: "osun" },
  { city: "Ilorin", citySlug: "ilorin", state: "Kwara", stateSlug: "kwara" },
  { city: "Akure", citySlug: "akure", state: "Ondo", stateSlug: "ondo" },
  {
    city: "Port Harcourt",
    citySlug: "port-harcourt",
    state: "Rivers",
    stateSlug: "rivers",
  },
] as const;
