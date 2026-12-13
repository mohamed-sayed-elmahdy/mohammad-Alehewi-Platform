"use client";

import { useRef, useState, type PointerEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { localizeJourneyPlace } from "@/data/journeys";
import { saudiCities } from "@/data/saudi-cities";
import {
  visitedCountries,
  type VisitedCountryFilter,
} from "@/data/visitedCountries";
import type { JourneyCityFilter } from "@/types/website";

type JourneysFiltersProps = {
  country: VisitedCountryFilter;
  location: JourneyCityFilter;
  onCountryChange: (country: VisitedCountryFilter) => void;
  onLocationChange: (location: JourneyCityFilter) => void;
};

const chipClass = (isActive: boolean) =>
  `shrink-0 cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent) ${
    isActive
      ? "border-(--color-accent) bg-(--color-accent) text-[#08111f]"
      : "border-(--color-accent)/25 bg-(--color-surface)/45 text-(--color-secondary-text) hover:border-(--color-accent)/60 hover:text-(--color-text)"
  }`;

export default function JourneysFilters({
  country,
  location,
  onCountryChange,
  onLocationChange,
}: JourneysFiltersProps) {
  const locale = useLocale() === "en" ? "en" : "ar";
  const t = useTranslations("Journeys.filters");
  const common = useTranslations("Common");
  const secondaryFiltersRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef({ x: 0, scrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const isSaudiCountrySelected = country === "السعودية";

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    const row = secondaryFiltersRef.current;
    if (!row) return;

    dragStartRef.current = { x: event.clientX, scrollLeft: row.scrollLeft };
    row.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || event.pointerType !== "mouse") return;

    const row = secondaryFiltersRef.current;
    if (!row) return;

    row.scrollLeft = dragStartRef.current.scrollLeft - (event.clientX - dragStartRef.current.x);
  };

  const stopDragging = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    const row = secondaryFiltersRef.current;
    if (row?.hasPointerCapture(event.pointerId)) {
      row.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  };

  return (
    <div className="space-y-4">
      <div
        className="flex flex-wrap justify-center gap-2"
        role="group"
        aria-label={t("byCountry")}
      >
        {visitedCountries.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={country === item}
            onClick={() => onCountryChange(item)}
            className={chipClass(country === item)}
          >
            {item === "all" ? common("all") : localizeJourneyPlace(item, locale)}
          </button>
        ))}
      </div>

      {isSaudiCountrySelected ? (
        <div className="group relative -mx-4 min-w-0 sm:mx-0">
          <div
            ref={secondaryFiltersRef}
            className={`min-w-0 select-none overflow-x-auto overscroll-x-contain px-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-0 ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
            role="group"
            aria-label={t("byCity")}
            title={t("dragCities")}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDragging}
            onPointerCancel={stopDragging}
          >
            <div className="flex w-max gap-2">
              <button
                type="button"
                aria-pressed={location === "all"}
                onClick={() => onLocationChange("all")}
                className={chipClass(location === "all")}
              >
                {common("all")}
              </button>
              {saudiCities.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={location === item}
                  onClick={() => onLocationChange(item)}
                  className={chipClass(location === item)}
                >
                  {localizeJourneyPlace(item, locale)}
                </button>
              ))}
            </div>
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-(--color-background) to-transparent opacity-70 transition-opacity group-hover:opacity-100"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-linear-to-r from-(--color-background) to-transparent opacity-70 transition-opacity group-hover:opacity-100"
          />
        </div>
      ) : null}
    </div>
  );
}
