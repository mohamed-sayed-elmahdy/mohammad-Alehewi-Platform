import Image from "next/image";
import { MapPinned } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

export default function HeroSaudiFeature() {
  const locale = useLocale();
  const t = useTranslations("Home.hero.saudiFeature");
  const featuredCities = [
    t("cityMakkah"),
    t("cityRiyadh"),
    t("cityJeddah"),
    t("cityQassim"),
  ];

  return (
    <aside
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="flex w-full items-center justify-center lg:translate-y-12 lg:pe-6"
    >
      <div className="relative w-full max-w-[340px] overflow-hidden rounded-[30px] border border-(--color-accent)/35 bg-[rgba(7,17,30,0.5)] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.4)] sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-16 -top-20 size-52 rounded-full border border-(--color-accent)/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-8 -top-12 size-36 rounded-full border border-(--color-accent)/10"
        />

        <div className="relative flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-(--color-accent)/20 bg-(--color-accent)/5 px-3 py-1.5">
            <span className="size-1.5 rounded-full bg-(--color-accent) shadow-[0_0_10px_var(--color-accent)]" />
            <span className="text-[11px] font-semibold tracking-wide text-(--color-accent)">
              {t("eyebrow")}
            </span>
          </div>
          <div className="flex h-11 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-black/30 shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
            <Image
              src="/flags/sa.svg"
              alt={t("flagAlt")}
              width={64}
              height={44}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="relative mt-5">
          <h3 className="font-alexandria text-xl font-bold leading-[1.5] text-(--color-text) sm:text-2xl">
            {t("title")}
          </h3>
          <p className="mt-2 max-w-[28ch] text-sm leading-6 text-(--color-secondary-text)">
            {t("description")}
          </p>
        </div>

        <div className="relative mt-5 border-t border-white/10 pt-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2">
              <p className="font-alexandria text-3xl font-bold leading-none text-(--color-accent)">
                {t("citiesCount")}
              </p>
              <p className="text-xs font-medium text-(--color-secondary-text)">
                {t("citiesLabel")}
              </p>
            </div>
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-(--color-accent)/20 bg-(--color-accent)/5">
              <MapPinned
                aria-hidden="true"
                className="size-5 text-(--color-accent)"
                strokeWidth={1.6}
              />
            </div>
          </div>
          <div className="mt-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-(--color-accent)/20 bg-(--color-accent)/5 px-3 py-1.5">
              <span className="size-1.5 rounded-full bg-(--color-accent) shadow-[0_0_10px_var(--color-accent)]" />
              <span className="text-[11px] font-semibold tracking-wide text-(--color-accent)">
                {t("featuredCitiesLabel")}
              </span>
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {featuredCities.map((city) => (
              <span
                key={city}
                className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-(--color-text)"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
