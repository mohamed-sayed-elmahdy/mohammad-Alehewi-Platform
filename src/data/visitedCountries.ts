export const visitedCountries = ["all", "saudi"] as const;

export type VisitedCountryFilter = (typeof visitedCountries)[number];