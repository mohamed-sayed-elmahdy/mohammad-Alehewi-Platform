import type {
  CityId,
  CountryId,
  LocalizedText,
  PlaceReference,
} from "@/types/website";

type Country = {
  id: CountryId;
  name: LocalizedText;
};

type City = {
  id: CityId;
  countryId: CountryId;
  name: LocalizedText;
};

export const countries = [
  { id: "saudi", name: { ar: "السعودية", en: "Saudi Arabia" } },
  { id: "egypt", name: { ar: "مصر", en: "Egypt" } },
  { id: "turkey", name: { ar: "تركيا", en: "Türkiye" } },
  { id: "georgia", name: { ar: "جورجيا", en: "Georgia" } },
] satisfies readonly Country[];

export const cities = [
  { id: "riyadh", countryId: "saudi", name: { ar: "الرياض", en: "Riyadh" } },
  { id: "jeddah", countryId: "saudi", name: { ar: "جدة", en: "Jeddah" } },
  { id: "makkah", countryId: "saudi", name: { ar: "مكة", en: "Makkah" } },
  { id: "dammam", countryId: "saudi", name: { ar: "الدمام", en: "Dammam" } },
  { id: "taif", countryId: "saudi", name: { ar: "الطائف", en: "Taif" } },
  { id: "qassim", countryId: "saudi", name: { ar: "القصيم", en: "Al Qassim" } },
  { id: "cairo", countryId: "egypt", name: { ar: "القاهرة", en: "Cairo" } },
  { id: "istanbul", countryId: "turkey", name: { ar: "إسطنبول", en: "Istanbul" } },
  { id: "trabzon", countryId: "turkey", name: { ar: "طرابزون", en: "Trabzon" } },
  { id: "tbilisi", countryId: "georgia", name: { ar: "تبليسي", en: "Tbilisi" } },
  { id: "batumi", countryId: "georgia", name: { ar: "باتومي", en: "Batumi" } },
  { id: "madinah", countryId: "saudi", name: { ar: "المدينة المنورة", en: "Madinah" } },
  { id: "unaizah", countryId: "saudi", name: { ar: "عنيزة", en: "Unaizah" } },
  { id: "tabuk", countryId: "saudi", name: { ar: "تبوك", en: "Tabuk" } },
  { id: "buraidah", countryId: "saudi", name: { ar: "بريدة", en: "Buraidah" } },
  { id: "abha", countryId: "saudi", name: { ar: "أبها", en: "Abha" } },
  { id: "khobar", countryId: "saudi", name: { ar: "الخبر", en: "Al Khobar" } },
] satisfies readonly City[];

export const saudiCityFilterIds = [
  "riyadh",
  "jeddah",
  "makkah",
  "taif",
  "unaizah",
  "buraidah",
  "abha",
  "tabuk",
  "khobar",
] satisfies readonly CityId[];

export function getCountryName(countryId: CountryId, locale: "ar" | "en") {
  const country = countries.find((item) => item.id === countryId);

  if (!country) {
    throw new Error(`Unknown country ID: "${countryId}".`);
  }

  return country.name[locale];
}

export function getCityName(cityId: CityId, locale: "ar" | "en") {
  const city = cities.find((item) => item.id === cityId);

  if (!city) {
    throw new Error(`Unknown city ID: "${cityId}".`);
  }

  return city.name[locale];
}


export function getPlaceName(place: PlaceReference, locale: "ar" | "en") {
  return place.cityId
    ? getCityName(place.cityId, locale)
    : getCountryName(place.countryId, locale);
}

export function getPlaceLocationLabel(
  place: PlaceReference,
  locale: "ar" | "en",
) {
  const country = getCountryName(place.countryId, locale);

  return place.cityId
    ? `${getCityName(place.cityId, locale)} · ${country}`
    : country;
}
