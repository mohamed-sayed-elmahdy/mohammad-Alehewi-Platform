export const visitedCountries = ["all", "السعودية"] as const;

export type VisitedCountryFilter = (typeof visitedCountries)[number];