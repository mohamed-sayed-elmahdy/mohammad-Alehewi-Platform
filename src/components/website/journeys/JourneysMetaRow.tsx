import { useLocale, useTranslations } from "next-intl";
import { localizeJourneyPlace } from "@/data/journeys";
import type { JourneyCityFilter } from "@/types/website";
import type { VisitedCountryFilter } from "@/data/visitedCountries";

type JourneysMetaRowProps = {
  count: number;
  country: VisitedCountryFilter;
  location: JourneyCityFilter;
};

export default function JourneysMetaRow({
  count,
  country,
  location,
}: JourneysMetaRowProps) {
  const locale = useLocale() === "en" ? "en" : "ar";
  const t = useTranslations("Journeys");
  const countLabel = new Intl.NumberFormat(locale === "ar" ? "ar-SA" : "en-US").format(count);
  const locationLabel = location !== "all"
    ? t("inLocation", { location: localizeJourneyPlace(location, locale) })
    : country === "السعودية"
      ? t("inSaudi")
      : t("worldwide");

  return (
    <div className="flex items-center justify-between gap-4 border-y border-(--color-accent)/15 py-4 text-sm">
      <p className="font-medium text-(--color-text)">
        {t("results", { count: countLabel, location: locationLabel })}
      </p>
      <p className="shrink-0 text-(--color-secondary-text)">{t("latestFirst")}</p>
    </div>
  );
}
