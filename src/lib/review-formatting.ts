import type { ReviewItem } from "@/types/website";
import { getPlaceLocationLabel } from "@/data/places";

export function getReviewLocationLabel(
  review: Pick<ReviewItem, "cityId" | "countryId">,
  locale: "ar" | "en",
) {
  return getPlaceLocationLabel(review, locale);
}

export function getReviewDateLabel(dateISO: string, locale: "ar" | "en") {
  const date = new Date(`${dateISO}T00:00:00.000Z`);

  return new Intl.DateTimeFormat(
    locale === "ar" ? "ar-SA-u-ca-gregory" : "en-US",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    },
  ).format(date);
}
