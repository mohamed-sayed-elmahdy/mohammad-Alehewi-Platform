import { Compass } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import GoldActionLink from "@/components/shared/GoldActionLink";

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <section className="relative isolate flex min-h-[65vh] items-center justify-center overflow-hidden bg-(--color-background) px-6 py-20 text-(--color-text)">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(243,193,92,0.09),transparent_62%)]"
      />

      <div className="mx-auto w-full max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-(--color-accent)">
          {t("eyebrow")}
        </p>

        <div className="mx-auto mt-8 flex size-20 items-center justify-center rounded-full border border-(--color-accent)/30 bg-(--color-accent)/5">
          <Compass
            aria-hidden="true"
            className="size-10 text-(--color-accent)"
            strokeWidth={1.5}
          />
        </div>

        <p className="mt-6 font-alexandria text-7xl font-bold tracking-[0.12em] text-(--color-accent) sm:text-8xl">
          404
        </p>
        <h1 className="mt-3 font-alexandria text-2xl font-bold sm:text-3xl">
          {t("title")}
        </h1>
        <p className="mx-auto mt-5 max-w-xl leading-8 text-(--color-secondary-text)">
          {t("description")}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <GoldActionLink
            href="/"
            ariaLabel={t("home")}
            className="box-border h-11 min-h-11 max-h-11 shrink-0 whitespace-nowrap rounded-full py-0 sm:py-0"
          >
            {t("home")}
          </GoldActionLink>
          <Link
            href="/reviews"
            className="box-border inline-flex h-11 min-h-11 max-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/20 px-6 py-0 text-sm leading-5 font-semibold text-(--color-text) transition hover:border-(--color-accent) hover:text-(--color-accent) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-accent)"
          >
            {t("reviews")}
          </Link>
        </div>
      </div>
    </section>
  );
}
