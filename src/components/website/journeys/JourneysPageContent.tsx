"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { journeys } from "@/data/journeys";
import type { VisitedCountryFilter } from "@/data/visitedCountries";
import type { JourneyCityFilter } from "@/types/website";
import JourneysFilters from "./JourneysFilters";
import JourneysGrid from "./JourneysGrid";
import JourneysMetaRow from "./JourneysMetaRow";

export default function JourneysPageContent() {
  const locale = useLocale() === "en" ? "en" : "ar";
  const t = useTranslations("Journeys");
  const [country, setCountry] = useState<VisitedCountryFilter>("all");
  const [location, setLocation] = useState<JourneyCityFilter>("all");

  const filteredJourneys = useMemo(
    () =>
      journeys.filter((journey) => {
        if (country !== "all" && journey.country.ar !== country) return false;
        if (location !== "all" && journey.city?.ar !== location) return false;
        return true;
      }),
    [country, location],
  );

  const handleCountryChange = (nextCountry: VisitedCountryFilter) => {
    setCountry(nextCountry);
    setLocation("all");
  };

  return (
    <section
      className="bg-(--color-background) py-8 pb-16 sm:py-10 sm:pb-24 lg:py-12"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-10">
        <JourneysFilters
          country={country}
          location={location}
          onCountryChange={handleCountryChange}
          onLocationChange={setLocation}
        />
        <div className="mt-6 sm:mt-8">
          <JourneysMetaRow
            count={filteredJourneys.length}
            country={country}
            location={location}
          />
        </div>
        <div className="mt-6 sm:mt-8">
          {filteredJourneys.length > 0 ? (
            <JourneysGrid journeys={filteredJourneys} />
          ) : (
            <div className="rounded-[24px] border border-dashed border-(--color-accent)/30 bg-(--color-surface)/35 px-6 py-16 text-center">
              <h2 className="font-alexandria text-xl font-bold text-(--color-text)">
                {t("empty.title")}
              </h2>
              <p className="mt-3 text-sm leading-7 text-(--color-secondary-text)">
                {t("empty.description")}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
