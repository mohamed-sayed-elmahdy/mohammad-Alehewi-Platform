"use client";

import { useRouter } from "@/i18n/navigation";
import { useMemo, useState } from "react";
import { categories } from "@/data/categories";
import { reviews } from "@/data/reviews";
import { saudiCityFilterIds } from "@/data/places";
import type {
  JourneyCityFilter,
  ReviewCategoryFilter,
  ReviewSort,
} from "@/types/website";
import ReviewsEmptyState from "./ReviewsEmptyState";
import ReviewsFilters from "./ReviewsFilters";
import ReviewsGrid from "./ReviewsGrid";
import ReviewsMetaRow from "./ReviewsMetaRow";
import { visitedCountries } from "@/data/visitedCountries";
import type { VisitedCountryFilter } from "@/data/visitedCountries";

type ReviewsPageContentProps = {
  initialCategory: ReviewCategoryFilter;
};

export default function ReviewsPageContent({
  initialCategory,
}: ReviewsPageContentProps) {
  const router = useRouter();
  const [selectedCountry, setSelectedCountry] =
    useState<VisitedCountryFilter>("all");
  const [selectedCity, setSelectedCity] =
    useState<JourneyCityFilter>("all");
  const [selectedCategory, setSelectedCategory] =
    useState<ReviewCategoryFilter>(initialCategory);
  const [sort, setSort] = useState<ReviewSort>("newest");

  const filteredReviews = useMemo(() => {
    const locationAndCategoryReviews = reviews.filter((review) => {
      if (
        selectedCountry !== "all" &&
        review.countryId !== selectedCountry
      ) {
        return false;
      }
      if (selectedCity !== "all" && review.cityId !== selectedCity) return false;
      if (selectedCategory !== "all" && review.categoryId !== selectedCategory) {
        return false;
      }
      return true;
    });

    return [...locationAndCategoryReviews].sort((first, second) => {
      const newestFirst = second.dateISO.localeCompare(first.dateISO);

      switch (sort) {
        case "newest":
          return newestFirst;
        case "oldest":
          return -newestFirst;
        case "top-rated":
          return second.rating - first.rating || newestFirst;
        case "lowest-rated":
          return first.rating - second.rating || newestFirst;
        default:
          return 0;
      }
    });
  }, [selectedCategory, selectedCity, selectedCountry, sort]);

  const handleCountryChange = (country: VisitedCountryFilter) => {
    setSelectedCountry(country);
    setSelectedCity("all");
  };

  const handleCategoryChange = (category: ReviewCategoryFilter) => {
    if (category === selectedCategory) return;

    setSelectedCategory(category);
    router.push(
      category === "all"
        ? "/reviews"
        : `/reviews?category=${encodeURIComponent(category)}`,
      { scroll: false },
    );
  };

  const resetFilters = () => {
    setSelectedCountry("all");
    setSelectedCity("all");
    setSelectedCategory("all");
    setSort("newest");
    router.push("/reviews", { scroll: false });
  };

  return (
    <section className="bg-(--color-background) py-8 pb-16 sm:py-10 sm:pb-24 lg:py-12">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-10">
        <ReviewsFilters
          categories={categories}
          countries={visitedCountries}
          cities={saudiCityFilterIds}
          selectedCountry={selectedCountry}
          selectedCity={selectedCity}
          onCountryChange={handleCountryChange}
          onCityChange={setSelectedCity}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
        <div className="mt-6 sm:mt-4">
          <ReviewsMetaRow
            sort={sort}
            onSortChange={setSort}
          />
        </div>
        <div className="mt-6 sm:mt-8">
          {filteredReviews.length > 0 ? (
            <ReviewsGrid reviews={filteredReviews} />
          ) : (
            <ReviewsEmptyState onReset={resetFilters} />
          )}
        </div>
      </div>
    </section>
  );
}
