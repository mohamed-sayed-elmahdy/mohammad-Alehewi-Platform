import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Journey } from "@/types/website";
import { getPlaceName } from "@/data/places";

type JourneyMarkerProps = {
  journey: Journey;
};

export default function JourneyMarker({ journey }: JourneyMarkerProps) {
  const locale = useLocale() === "en" ? "en" : "ar";
  const t = useTranslations("Home.journeyMap");

  return (
    <li className="relative grid gap-3 rounded-[24px] border border-white/10 bg-[#0f172a]/70 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.18)]">
      <span className="text-sm font-semibold uppercase tracking-[0.28em] text-[#f3c15c]">
        {journey.year}
      </span>
      <h3 className="text-2xl font-semibold leading-tight text-white">{journey.title[locale]}</h3>
      <p className="text-sm leading-7 text-slate-300">{journey.description[locale]}</p>
      <div className="flex items-center justify-between text-sm text-slate-400">
        <span>{getPlaceName(journey, locale)}</span>
        <Link href={journey.href} className="text-[#f3c15c] transition hover:text-white">
          {t("viewMap")}
        </Link>
      </div>
    </li>
  );
}
